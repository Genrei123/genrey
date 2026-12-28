import { copyFileSync, existsSync, constants } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));

for (const workspace of ['app', 'studio']) {
  const target = resolve(root, workspace, '.env.local');
  if (existsSync(target)) {
    console.log(`Keeping ${workspace}/.env.local`);
  } else {
    copyFileSync(resolve(root, workspace, '.env.example'), target, constants.COPYFILE_EXCL);
    console.log(`Created ${workspace}/.env.local`);
  }
}

console.log('Published Sanity content works without tokens. Add a read token for draft preview.');
console.log('Frontend: http://localhost:3000 | Studio: http://localhost:3333');
