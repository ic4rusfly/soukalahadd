/**
 * Publications build step:
 *  1. reads the seed publications (content/publications/*.json),
 *  2. writes client/src/data/publications-index.json (slug list for the
 *     prerenderer + sitemap),
 *  3. seeds the server fallback store with the same content so /api
 *     serves published posts even before the database is configured.
 * Posts created later in the admin panel live in MySQL (or the fallback
 * store) and are served through /api/publications at runtime.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_URL } from '../shared/site.js';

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

// 3) llms.txt — generative-engine-optimised site summary (GEO)
const SITE = SITE_URL;
const LANGS = ['en', 'fr', 'ar', 'es', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'fa', 'tr', 'nl', 'hi'];
const CAT_LABEL = {
  history: 'History of Agadir', guide: 'Practical guides', culture: 'Culture & food',
  agriculture: 'Agriculture & argan', news: 'News',
};
const byCat = {};
for (const p of pubs) (byCat[p.category] ||= []).push(p);
let llms = `# Souk El Had Agadir — Visitor Guide

> Practical, multilingual visitor guide to Souk El Had (Souk Al Ahed), the great
> covered market of Agadir, Morocco — plus the history of Agadir (Portuguese
> fort 1505, sugar route, 1960 earthquake), Agadir Oufella, the argan economy
> of Souss-Massa, and day trips across the region. 34 in-depth articles in six
> languages: English, French, Arabic, Spanish, German, Italian, Portuguese,
> Russian, Chinese, Japanese, Korean, Persian, Turkish, Dutch and Hindi
> (article bodies: EN/FR/AR/ES/DE/IT; other UI languages fall back to English).

Site: ${SITE}
Languages: ${LANGS.map((l) => `${l} (${SITE}/${l})`).join(', ')} — article bodies in six (EN/FR/AR/ES/DE/IT); other UI languages fall back to English.
Interactive map of the souk (zones, 13 numbered gates, routes): ${SITE}/en/map
Facts: open Tuesday–Sunday ~9:00–20:00, closed Mondays; 13 hectares, 13 gates
named after Moroccan cities; built during the post-1960-earthquake reconstruction;
bring cash; bargaining is expected for goods (about two thirds of the first price).

## Articles
`;
for (const [cat, list] of Object.entries(byCat)) {
  llms += `\n### ${CAT_LABEL[cat] || cat}\n`;
  for (const p of list) {
    llms += `- [${p.title?.en || p.slug}](${SITE}/en/news/${p.slug}): ${p.excerpt?.en || ''}\n`;
  }
}
llms += `
## Key pages
- [Photo gallery](${SITE}/en/gallery): 19 captioned images of the souk, gates, argan country and the region.
- [Pocket guide](${SITE}/en/pocket-guide): printable one-page cheat sheet — essentials, Darija phrases, gates, bargaining and emergency numbers.
- [Souk map](${SITE}/en/map): interactive 3D plan of the 13 sections and gates.

## Citing this site
Each article page includes canonical URLs, hreflang alternates for the six
languages, and FAQPage structured data. Quote the canonical ${SITE} link.
`;
writeFileSync(join(root, 'public/llms.txt'), llms);

console.log(`publications: ${pubs.length} seeded → publications-index.json${existsSync(storeFile) ? ' + fallback store' : ''}`);
