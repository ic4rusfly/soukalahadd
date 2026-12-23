/**
 * Publications build step:
 *  1. reads the seed publications (content/publications/*.json),
 *  2. writes client/src/data/publications-index.json (slug list for the
 *     prerenderer + sitemap),
 *  3. seeds the server fallback store with the same content so /api
 *     serves published posts even before Supabase is configured.
 * Posts created later in the admin panel live in Supabase (or the fallback
 * store) and are served through /api/publications at runtime.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const seedDir = join(root, 'content', 'publications');

const files = existsSync(seedDir) ? readdirSync(seedDir).filter((f) => f.endsWith('.json')) : [];
const pubs = files.map((f) => JSON.parse(readFileSync(join(seedDir, f), 'utf8')));

// 1) full content for the client (sync import → SEO-safe prerendering)
const index = pubs.map((p) => ({ slug: p.slug, title: p.title?.en || p.slug, category: p.category }));
mkdirSync(join(root, 'client/src/data'), { recursive: true });
writeFileSync(join(root, 'client/src/data/publications-index.json'), JSON.stringify(index, null, 1));
writeFileSync(join(root, 'client/src/data/publications.json'), JSON.stringify(pubs));

// 2) seed the server fallback store (only when it doesn't exist yet —
//    never clobber posts created from the admin panel)
const storeFile = join(root, 'server/data/admin/publications.json');
if (!existsSync(storeFile)) {
  mkdirSync(join(root, 'server/data/admin'), { recursive: true });
  writeFileSync(storeFile, JSON.stringify(pubs, null, 1));
}

console.log(`publications: ${pubs.length} seeded → publications-index.json${existsSync(storeFile) ? ' + fallback store' : ''}`);
