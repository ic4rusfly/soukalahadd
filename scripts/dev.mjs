/**
 * Dev runner: Vite (5173, SPA + HMR) alongside the Express API (3001).
 * Ctrl-C stops both.
 */
import { spawn } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const children = [];

function run(name, cmd, args) {
  const p = spawn(cmd, args, { cwd: root, stdio: ['ignore', 'inherit', 'inherit'] });
  p.on('exit', (code) => {
    if (code !== null && code !== 0) {
      console.error(`[dev] ${name} exited with ${code}`);
      shutdown(code);
    }
  });
  children.push(p);
  return p;
}

function shutdown(code = 0) {
  for (const p of children) {
    try {
      p.kill('SIGTERM');
    } catch {
      /* already gone */
    }
  }
  process.exit(code);
}

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));

const viteBin = join(root, 'node_modules', 'vite', 'bin', 'vite.js');
run('client', process.execPath, [viteBin]);
run('api', process.execPath, [join(root, 'server', 'dev.js')]);

console.log('[dev] client → http://localhost:5173  ·  api → http://127.0.0.1:3001');
