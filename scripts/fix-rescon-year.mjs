import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const projectId = process.env.SANITY_PROJECT_ID || '1fqlmhsf';
const dataset = process.env.SANITY_DATASET || 'production';
const token = process.env.SANITY_AUTH_TOKEN;
const apply = process.argv.includes('--apply');
const api = `https://${projectId}.api.sanity.io/v2025-02-19/data`;
const headers = token ? { Authorization: `Bearer ${token}` } : {};

async function request(url, options = {}) {
  const response = await fetch(url, { ...options, headers: { ...headers, ...options.headers } });
  if (!response.ok) {
    // Do not print request headers or credentials, even on authentication errors.
    throw new Error(`Sanity request failed: HTTP ${response.status}`);
  }
  return response.json();
}

async function main() {
  if (apply && !token) throw new Error('Set SANITY_AUTH_TOKEN to a token with editor access before using --apply.');

  const url = new URL(`${api}/query/${dataset}`);
  url.searchParams.set('query', '*[_type == "post" && title match "*ResCon*"]');
  url.searchParams.set('perspective', 'raw');
  const { result: documents } = await request(url);
  const outdated = documents.filter((doc) => /\brescon\s+2027\b/i.test(doc.title));

  if (!outdated.length) {
    console.log('ResCon content already uses 2026; no changes needed.');
    return;
  }

  const mutations = outdated.map((doc) => ({
    patch: {
      id: doc._id,
      ifRevisionID: doc._rev,
      set: { title: doc.title.replace(/\brescon\s+2027\b/gi, 'ResCon 2026') },
    },
  }));

  for (const { patch } of mutations) {
    console.log(`${patch.id}: ${outdated.find((doc) => doc._id === patch.id).title} -> ${patch.set.title}`);
  }
  if (!apply) {
    console.log('Dry run. Add --apply to publish these title corrections.');
    return;
  }

  const artifacts = fileURLToPath(new URL('../artifacts/', import.meta.url));
  mkdirSync(artifacts, { recursive: true });
  const backup = resolve(artifacts, `rescon-before-${new Date().toISOString().replace(/[:.]/g, '-')}.json`);
  writeFileSync(backup, JSON.stringify({ projectId, dataset, documents: outdated }, null, 2));

  await request(`${api}/mutate/${dataset}?visibility=sync`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ mutations }),
  });

  const { result: verified } = await request(url);
  if (verified.some((doc) => /\brescon\s+2027\b/i.test(doc.title))) {
    throw new Error('The verification query still contains ResCon 2027.');
  }
  console.log(`Published and verified ${mutations.length} title correction(s). Backup: ${backup}`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
