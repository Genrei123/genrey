import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const npmCli = process.env.npm_execpath;

if (!npmCli) {
  console.error('Run this script with npm run bootstrap.');
  process.exit(1);
}

for (const args of [['ci'], ['run', 'setup'], ['run', 'serve']]) {
  const result = spawnSync(process.execPath, [npmCli, ...args], {
    cwd: root,
    stdio: 'inherit',
    env: process.env,
  });
  if (result.error || result.status !== 0) {
    console.error(result.error?.message ?? `npm ${args.join(' ')} stopped.`);
    process.exit(result.status || 1);
  }
}
