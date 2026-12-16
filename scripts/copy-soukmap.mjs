/**
 * Copy the runnable SoukMap client (the recovered soukmap.com build in
 * /soukmap) into dist/soukmap so it can be served statically:
 *   /map                      → /soukmap/index.html   (via rewrite / route)
 *   /_next/static/immutable/… → /soukmap/chunks|public/media/…
 *   /d/c.bin                  → /soukmap/data/d/c.bin
 * Only the parts the app actually serves are copied — the reading copies
 * in soukmap/src and the helper scripts stay out of the deployment.
 */
import { cpSync, existsSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'soukmap');
const out = join(root, 'dist', 'soukmap');

if (!existsSync(join(src, 'index.html'))) {
  console.error('soukmap/index.html missing — nothing to copy.');
  process.exit(1);
}

rmSync(out, { recursive: true, force: true });
for (const part of ['index.html', 'chunks', 'data', 'public']) {
  cpSync(join(src, part), join(out, part), { recursive: true });
}
console.log('soukmap: app copied → dist/soukmap');
