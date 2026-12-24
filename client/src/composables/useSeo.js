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
const ROUTE_SLUGS = ['souk-el-ahed-90-minute-express-route', 'souk-el-ahed-food-stalls-tasting-route'];
const ROUTE_TIMES = { 'souk-el-ahed-90-minute-express-route': 'PT1H30M', 'souk-el-ahed-food-stalls-tasting-route': 'PT2H' };

function stripMd(s) {
  return s
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_#>]+/g, '')
    .trim();
}

/** Parse a route article's numbered steps → HowTo JSON-LD (format A: "**0:00 — Name.** text", format B: "1. **Name** — text"). */
export function howtoJsonld(slug, name, md) {
  if (!ROUTE_SLUGS.includes(slug) || !md) return null;
  const steps = [];
  for (const raw of md.split('\n')) {
    const line = raw.trim();
    let m = line.match(/^\*\*(\d[\d:]*\s*[—-]\s*[^.*]+?)\.\*\*\s*(.+)$/);
    if (m) { steps.push({ name: m[1].trim(), text: stripMd(m[2]) }); continue; }
    m = line.match(/^(\d+)\.\s*\*\*([^*]+)\*\*\s*[—-]\s*(.+)$/);
    if (m) { steps.push({ name: m[2].trim(), text: stripMd(m[3]) }); }
  }
  if (steps.length < 3) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    ...(ROUTE_TIMES[slug] ? { totalTime: ROUTE_TIMES[slug] } : {}),
    inLanguage: undefined,
    step: steps.map((s) => ({ '@type': 'HowToStep', name: s.name, text: s.text })),
  };
}

export function localBusinessJsonld() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://soukalahad.vercel.app/#souk-el-had',
    name: 'Souk El Had d\u2019Agadir',
    alternateName: ['Souk Al Ahed', 'Souk El Had Agadir', 'سوق الأحد أكادير'],
    description: 'The largest covered market in Agadir — 13 sections behind numbered gates, spices, argan oil, silver, crafts and street food. Closed Mondays.',
    url: 'https://soukalahad.vercel.app/',
    image: 'https://soukalahad.vercel.app/assets/images/pwa-icon-512.png',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Agadir',
      addressRegion: 'Souss-Massa',
      addressCountry: 'MA',
    },
    geo: { '@type': 'GeoCoordinates', latitude: 30.4128, longitude: -9.5796 },
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '09:00',
      closes: '20:00',
    }],
    priceRange: '$$',
  };
}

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
  pt: 'pt_PT',
  ru: 'ru_RU',
  zh: 'zh_CN',
  ja: 'ja_JP',
  ko: 'ko_KR',
  fa: 'fa_IR',
  tr: 'tr_TR',
  nl: 'nl_NL',
  hi: 'hi_IN',
};

/** Alternate-language list for a page kind. */
export function langsFor(kind) {
  return kind === 'article' ? ARTICLE_LANGS : PAGE_LANGS;
}
