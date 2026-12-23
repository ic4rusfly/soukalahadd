/**
 * Copy the map client (the soukmap.com build mirror in /map, rebranded to
 * "Souk Al Ahed Map") into dist/soukmap so it can be served statically.
 * The dist layout matches the public URL contract used by vercel.json and
 * server/prod.js:
 *   /app                       → /soukmap/index.html (rewrite)
 *   /_next/…/chunks/…          → /soukmap/chunks/…    (rewrite)
 *   /_next/…/media/…           → /soukmap/public/media/… (rewrite)
 *   /d/…                       → /soukmap/data/d/…    (rewrite)
 * Only the parts the app actually serves are copied.
 */
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'map');
const out = join(root, 'dist', 'soukmap');

if (!existsSync(join(src, 'index.html'))) {
  console.error('map/index.html missing — nothing to copy.');
  process.exit(1);
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

// root files the app may reference (icons, favicon, manifest…)
for (const f of ['index.html', 'favicon.ico', 'icon.svg', 'apple-icon.png', 'manifest.webmanifest']) {
  if (existsSync(join(src, f))) cpSync(join(src, f), join(out, f));
}
if (existsSync(join(src, 'icons'))) cpSync(join(src, 'icons'), join(out, 'icons'), { recursive: true });
// chunks + leaflet media
cpSync(join(src, '_next/static/immutable/chunks'), join(out, 'chunks'), { recursive: true });
mkdirSync(join(out, 'public'), { recursive: true });
cpSync(join(src, '_next/static/immutable/media'), join(out, 'public/media'), { recursive: true });
// data bundle (c.bin, stalls.webp)
mkdirSync(join(out, 'data'), { recursive: true });
cpSync(join(src, 'd'), join(out, 'data/d'), { recursive: true });

console.log('soukmap: map client copied → dist/soukmap');
