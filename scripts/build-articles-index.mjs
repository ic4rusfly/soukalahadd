/**
 * Builds client/src/data/articles-index.json from the markdown sources:
 * frontmatter + reading time only (bodies stay in lazy chunks).
 * Runs as part of `npm run build` and `npm run dev` (via vite plugin below).
 */
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const contentDir = join(root, 'client/src/content');
const outFile = join(root, 'client/src/data/articles-index.json');

function parseFrontmatter(raw) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw);
  if (!m) return { data: {}, body: raw };
  const data = {};
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(':');
    if (i > 0) data[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return { data, body: raw.slice(m[0].length) };
}

const index = [];
for (const lang of readdirSync(contentDir)) {
  if (!/^[a-z]{2}$/.test(lang)) continue;
  for (const file of readdirSync(join(contentDir, lang))) {
    if (!file.endsWith('.md')) continue;
    const raw = readFileSync(join(contentDir, lang, file), 'utf8');
    const { data, body } = parseFrontmatter(raw);
    const words = body.split(/\s+/).filter(Boolean).length;
    const slug = file.replace(/\.md$/, '');
    index.push({
      lang,
      slug,
      category: data.category || 'visit',
      title: data.title || slug,
      description: data.description || '',
      published: data.published || '',
      minutes: Math.max(1, Math.round(words / 200)),
      path: `/${lang}/${data.category || 'visit'}/${slug}`,
    });
  }
}
index.sort((a, b) => (a.lang === b.lang ? (a.published < b.published ? 1 : -1) : a.lang.localeCompare(b.lang)));
mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, JSON.stringify(index, null, 0));
console.log(`[articles] indexed ${index.length} articles → data/articles-index.json`);
