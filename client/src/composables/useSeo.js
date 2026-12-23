/**
 * Per-route SEO head. During SSR the tags are collected by the prerenderer;
 * in the browser they are applied straight to document.head.
 *
 * Every emitted tag carries `data-seo` so re-application replaces cleanly.
 */
import { SITE_URL, PAGE_LANGS, ARTICLE_LANGS } from '../config.js';

let collector = null;

/** Called by entry-server around renderToString. */
export function setSeoCollector(fn) {
  collector = fn;
}

const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** Replace the language segment of a path: /en/map → /fr/map. */
export function langPath(path, lang) {
  const parts = String(path || '/').split('/');
  // ['', 'en', 'map'] — first non-empty segment is the language.
  if (parts.length > 1 && parts[1]) parts[1] = lang;
  else parts.splice(1, 0, lang);
  return parts.join('/');
}

function alternates(path, langs) {
  const out = [];
  for (const l of langs) {
    out.push(
      `<link data-seo rel="alternate" hreflang="${l}" href="${esc(SITE_URL + langPath(path, l))}">`,
    );
  }
  // x-default → English version of the page.
  out.push(
    `<link data-seo rel="alternate" hreflang="x-default" href="${esc(SITE_URL + langPath(path, 'en'))}">`,
  );
  return out;
}

function jsonLdTags(objects) {
  if (!objects) return [];
  return objects
    .filter(Boolean)
    .map(
      (o) =>
        `<script data-seo type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`,
    );
}

/**
 * opts: {
 *   title, description, path (canonical path incl. lang),
 *   type ('website'|'article'), image?, alternateLangs? (default PAGE_LANGS),
 *   jsonld?: object|array, noindex?
 * }
 * → HTML string used verbatim by the prerenderer.
 */
export function headTags(opts) {
  const path = opts.path || '/';
  const langs = opts.alternateLangs || PAGE_LANGS;
  const abs = SITE_URL + path;
  const title = opts.title;
  const desc = opts.description || '';
  const image = opts.image || '/assets/images/og-image.png';
  const tags = [
    `<title data-seo>${esc(title)}</title>`,
    `<meta data-seo name="description" content="${esc(desc)}">`,
    `<meta data-seo name="robots" content="${opts.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'}">`,
    `<link data-seo rel="canonical" href="${esc(abs)}">`,
    ...alternates(path, langs),
    `<meta data-seo property="og:type" content="${opts.type || 'website'}">`,
    `<meta data-seo property="og:site_name" content="Souk El Had · Agadir">`,
    `<meta data-seo property="og:title" content="${esc(title)}">`,
    `<meta data-seo property="og:description" content="${esc(desc)}">`,
    `<meta data-seo property="og:url" content="${esc(abs)}">`,
    `<meta data-seo property="og:image" content="${esc(SITE_URL + image)}">`,
    `<meta data-seo property="og:locale" content="${esc((opts.ogLocale || 'en_US'))}">`,
    `<meta data-seo name="twitter:card" content="summary_large_image">`,
    `<meta data-seo name="twitter:title" content="${esc(title)}">`,
    `<meta data-seo name="twitter:description" content="${esc(desc)}">`,
    `<meta data-seo name="twitter:image" content="${esc(SITE_URL + image)}">`,
    // Geo signals — the market's exact coordinates.
    `<meta data-seo name="geo.position" content="30.4128; -9.5796">`,
    `<meta data-seo name="geo.placename" content="Souk El Had, Agadir">`,
    `<meta data-seo name="geo.region" content="MA">`,
    `<meta data-seo name="ICBM" content="30.4128, -9.5796">`,
    ...jsonLdTags(opts.jsonld),
  ];
  return tags.join('\n    ');
}

function applyClient(opts) {
  if (typeof document === 'undefined') return;
  document.querySelectorAll('[data-seo]').forEach((n) => n.remove());
  const wrap = document.createElement('div');
  wrap.innerHTML = headTags(opts);
  while (wrap.firstChild) document.head.appendChild(wrap.firstChild);
}

/** Register SEO for the current page. Call once during setup. */
export function useSeo(opts) {
  if (collector) collector(opts);
  else applyClient(opts);
}

/** BreadcrumbList JSON-LD: items = [{ name, path }] (path absolute, with lang). */
export function breadcrumbJsonld(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: SITE_URL + it.path,
    })),
  };
}

/** FAQPage JSON-LD: faqs = [{ q, a }] (plain text, already stripped). */
export function faqJsonld(faqs) {
  if (!faqs || !faqs.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.slice(0, 10).map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

/** Standard crumbs: Home → …tail. */
export function crumbs(lang, t, tail = []) {
  const items = [{ name: t('brand.aria'), path: `/${lang}` }];
  for (const x of tail) items.push(x);
  return items;
}

/** OG locale per language (used by pages). */
export const OG_LOCALE = {
  en: 'en_US',
  fr: 'fr_FR',
  ar: 'ar_MA',
  es: 'es_ES',
  de: 'de_DE',
  it: 'it_IT',
};

/** Alternate-language list for a page kind. */
export function langsFor(kind) {
  return kind === 'article' ? ARTICLE_LANGS : PAGE_LANGS;
}
