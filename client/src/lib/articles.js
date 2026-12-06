/**
 * Article registry: build-time frontmatter index (small JSON) + lazy
 * markdown bodies. Works identically in SSR and the browser.
 */
import index from '../data/articles-index.json';
import { parseFrontmatter, renderMarkdown } from './markdown.js';

// Full bodies, loaded on demand per article (code-split by Vite).
const rawBodies = import.meta.glob('../content/*/*.md', {
  query: '?raw',
  import: 'default',
});

const byLang = new Map();
for (const entry of index) {
  if (!byLang.has(entry.lang)) byLang.set(entry.lang, []);
  byLang.get(entry.lang).push(entry);
}
const lookup = new Map(index.map((e) => [`${e.lang}/${e.slug}`, e]));

/** Listings for one language, newest first (index is pre-sorted). */
export function articleIndex(lang) {
  return byLang.get(lang) || [];
}

export function articleEntry(lang, slug) {
  return lookup.get(`${lang}/${slug}`) || null;
}

const htmlCache = new Map();

/** Load + render an article body (async; cached per session). */
export async function articleHtml(lang, slug) {
  const key = `${lang}/${slug}`;
  if (htmlCache.has(key)) return htmlCache.get(key);
  const loader = rawBodies[`../content/${lang}/${slug}.md`];
  if (!loader) return null;
  const { body } = parseFrontmatter(await loader());
  const html = renderMarkdown(body);
  htmlCache.set(key, html);
  return html;
}

/**
 * Sync access for route components. The router guard awaits `articleHtml`
 * before the component is created, so both SSR and hydration read the same
 * cache synchronously — no async-setup / hydration mismatch.
 */
export function cachedArticleHtml(lang, slug) {
  return htmlCache.get(`${lang}/${slug}`) ?? null;
}

/** Languages that carry this slug (for the "also available in" note). */
export function articleLangs(slug) {
  return index.filter((e) => e.slug === slug).map((e) => e.lang);
}
