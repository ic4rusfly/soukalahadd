/**
 * Prerenderer — runs after `vite build` (client) and `vite build --ssr`.
 *
 *  1. renders every language × static path (+ every markdown article) through
 *     the SSR entry, producing real HTML files in dist/ for SEO and first paint;
 *  2. writes the language-gateway dist/index.html (tiny, no bundle);
 *  3. emits sitemap.xml (with hreflang alternates) and robots.txt.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadEnvFile } from '../server/env.js';
import { PAGE_LANG_CODES, ARTICLE_LANG_CODES, STATIC_PATHS, SITE_URL as DEFAULT_SITE_URL } from '../shared/site.js';

// Pick up .env (GOOGLE_SITE_VERIFICATION, ADSENSE_CLIENT, SITE_URL…)
// so builds on cPanel read the same configuration the server does.
loadEnvFile();

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const SITE_URL = (process.env.SITE_URL || process.env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '');

// Optional ownership-verification token (Google Search Console / Google Ads
// "HTML tag" method). Set GOOGLE_SITE_VERIFICATION before the build; the
// matching meta tag is baked into the <head> of every page.
const GOOGLE_SITE_VERIFICATION = String(process.env.GOOGLE_SITE_VERIFICATION || '').trim().replace(/"/g, '');
const VERIFY_META = GOOGLE_SITE_VERIFICATION
  ? `<meta name="google-site-verification" content="${GOOGLE_SITE_VERIFICATION}">`
  : '';

// Optional Google AdSense publisher id ("ca-pub-…"). Set ADSENSE_CLIENT
// before the build to bake the AdSense loader into every page head and to
// generate dist/ads.txt. Leave empty until the site is AdSense-approved —
// nothing is loaded or generated while unset.
const ADSENSE_CLIENT = String(process.env.ADSENSE_CLIENT || '').trim();
if (ADSENSE_CLIENT && !/^ca-pub-\d{10,20}$/.test(ADSENSE_CLIENT)) {
  console.error(`prerender: ADSENSE_CLIENT looks wrong ("${ADSENSE_CLIENT}") — expected ca-pub-XXXXXXXXXX`);
  process.exit(1);
}
const ADSENSE_PUB = ADSENSE_CLIENT ? ADSENSE_CLIENT.replace(/^ca-/, '') : '';
const ADSENSE_SCRIPT = ADSENSE_CLIENT
  ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}" crossorigin="anonymous"></script>`
  : '';
const ADSENSE_META = ADSENSE_CLIENT
  ? `<meta name="google-adsense-account" content="${ADSENSE_CLIENT}">`
  : '';

const templatePath = join(dist, 'index.html');
if (!existsSync(templatePath)) {
  console.error('prerender: dist/index.html missing — run `vite build` first.');
  process.exit(1);
}
const template = readFileSync(templatePath, 'utf8');
// Preserve the Vite SPA shell — dist/index.html is overwritten by the
// language gateway below, but client-rendered routes (/admin, dynamic news
// slugs) still need the real shell to mount from.
writeFileSync(join(dist, 'shell.html'), template);

const ssrEntry = join(root, 'dist-ssr', 'entry-server.js');
if (!existsSync(ssrEntry)) {
  console.error('prerender: dist-ssr/entry-server.js missing — run `vite build --ssr` first.');
  process.exit(1);
}
const { render } = await import(pathToFileURL(ssrEntry).href);

const articles = JSON.parse(readFileSync(join(root, 'client/src/data/articles-index.json'), 'utf8'));
let publications = [];
try {
  publications = JSON.parse(readFileSync(join(root, 'client/src/data/publications-index.json'), 'utf8'));
} catch { /* no seed publications yet */ }

/* ---------- template filling ---------- */
function fill(page, url) {
  let out = template;

  // <html lang dir>
  out = out.replace(/<html\b[^>]*>/, `<html lang="${page.lang}" dir="${page.dir}">`);

  // Head markers (with structural fallbacks if Vite ever strips comments).
  // Language-root pages: preload the hero image (the LCP element) at the
  // right breakpoint so it starts downloading before the CSS is parsed.
  const heroPreload = /^\/[a-z]{2}\/?$/.test(url || '')
    ? '<link rel="preload" as="image" href="/assets/images/hero-v6-mob.jpg" media="(max-width: 880px)" fetchpriority="high"><link rel="preload" as="image" href="/assets/images/hero-v6.jpg" media="(min-width: 881px)" fetchpriority="high">'
    : '';
  const headHtml = [VERIFY_META, ADSENSE_META, ADSENSE_SCRIPT, heroPreload, page.head].filter(Boolean).join('\n    ');
  if (out.includes('<!--app-head-->')) {
    out = out.replace('<!--app-head-->', `\n    ${headHtml}\n  `);
  } else {
    out = out.replace('</head>', `  ${headHtml}\n  </head>`);
  }

  // Body markers.
  if (out.includes('<!--app-html-->')) {
    out = out.replace('<!--app-html-->', page.html);
  } else {
    out = out.replace(/(<div id="app">)[\s\S]*?(<\/div>)/, `$1${page.html}$2`);
  }

  // Hydration marker — tells main.js to hydrate instead of mounting fresh.
  out = out.replace('<div id="app">', '<div id="app" data-ssr>');

  return out;
}

/* ---------- URL collection ---------- */
const urls = [];
for (const lang of PAGE_LANG_CODES) {
  for (const p of STATIC_PATHS) {
    urls.push(`/${lang}${p}`);
  }
}
for (const a of articles) {
  urls.push(a.path);
}
for (const p of publications) {
  for (const lang of PAGE_LANG_CODES) urls.push(`/${lang}/news/${p.slug}`);
}

console.log(`prerender: ${urls.length} pages (${PAGE_LANG_CODES.length} langs × ${STATIC_PATHS.length} static + ${articles.length} articles + ${publications.length * PAGE_LANG_CODES.length} publications)`);

/* ---------- render loop ---------- */
let ok = 0;
let failed = 0;
for (const url of urls) {
  let page;
  try {
    page = await render(url);
  } catch (err) {
    failed++;
    console.error(`  ✗ ${url}: ${err.message}`);
    continue;
  }
  if (page.status === 404) {
    failed++;
    console.error(`  ✗ ${url}: rendered as 404`);
    continue;
  }
  const rel = url.replace(/^\//, ''); // en/map
  const outFile = rel ? join(dist, rel, 'index.html') : join(dist, 'index.html');
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, fill(page, url));
  ok++;
}
if (failed) {
  console.error(`prerender: ${failed} page(s) failed`);
  process.exit(1);
}
console.log(`prerender: ${ok} pages written`);

/* ---------- language gateway (dist/index.html) ---------- */
const gateway = `<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, follow">
${VERIFY_META}
<title>Souk El Had, Agadir — Visitor Guide</title>
<meta name="description" content="A practical visitor guide to Souk El Had, the big market of Agadir — map, routes and local tips.">
<link rel="canonical" href="${SITE_URL}/en">
<style>
  body{margin:0;background:#f6f8f5;color:#1d221f;font:17px/1.6 system-ui,-apple-system,sans-serif;display:grid;place-items:center;min-height:100vh;text-align:center;padding:2rem}
  .card{max-width:34rem}
  h1{font-family:Georgia,'Times New Roman',serif;font-size:clamp(2rem,6vw,3rem);margin:.2em 0}
  .tag{letter-spacing:.16em;font-size:.72rem;color:#777a55;text-transform:uppercase}
  nav{margin-top:1.6rem;display:flex;flex-wrap:wrap;gap:.6rem;justify-content:center}
  a{padding:.65em 1.3em;border-radius:999px;background:#2e6e4e;color:#ffffff;text-decoration:none;font-weight:600;font-size:.95rem}
  a:hover{background:#1e4d33}
  p{color:#55594f}
</style>
<script>
(function(){try{var s=localStorage.getItem('souk.lang');var n=(navigator.languages||[navigator.language||'']).map(function(x){return String(x).toLowerCase().slice(0,2)});var l=s||n[0];if(['en','fr','ar','es','de','it','pt','ru','zh','ja','ko','fa','tr','nl','hi'].indexOf(l)<0)l='en';location.replace('/'+l)}catch(e){location.replace('/en')}})();
</script>
</head>
<body>
  <div class="card">
    <svg width="72" height="72" viewBox="0 0 64 64" fill="none" aria-hidden="true" style="display:block;margin:0 auto">
      <rect x="2" y="2" width="60" height="60" rx="16" fill="#2e6e4e"/>
      <rect x="2" y="2" width="60" height="60" rx="16" stroke="#1e4d33" stroke-width="2.5"/>
      <rect x="18" y="18" width="28" height="28" fill="#e9a13b"/>
      <rect x="18" y="18" width="28" height="28" transform="rotate(45 32 32)" fill="#c65b40"/>
      <path d="M26.5 45 V37.5 A5.5 7 0 1 1 37.5 37.5 V45 Z" fill="#ffffff"/>
      <circle cx="32" cy="41" r="2.1" fill="#e9a13b"/>
    </svg>
    <p class="tag">Agadir · Morocco</p>
    <h1>Souk El Had</h1>
    <p>A practical visitor guide — market map, A→B walking routes and local tips, in fifteen languages.</p>
    <nav>
      <a href="/en" lang="en">English</a>
      <a href="/fr" lang="fr">Français</a>
      <a href="/ar" lang="ar" dir="rtl">العربية</a>
      <a href="/es" lang="es">Español</a>
      <a href="/de" lang="de">Deutsch</a>
      <a href="/it" lang="it">Italiano</a>
      <a href="/pt" lang="pt">Português</a>
      <a href="/ru" lang="ru">Русский</a>
      <a href="/zh" lang="zh">中文</a>
      <a href="/ja" lang="ja">日本語</a>
      <a href="/ko" lang="ko">한국어</a>
      <a href="/fa" lang="fa" dir="rtl">فارسی</a>
      <a href="/tr" lang="tr">Türkçe</a>
      <a href="/nl" lang="nl">Nederlands</a>
      <a href="/hi" lang="hi">हिन्दी</a>
    </nav>
  </div>
</body>
</html>
`;
writeFileSync(join(dist, 'index.html'), gateway);
console.log('prerender: language gateway → dist/index.html');

/* ---------- sitemap ---------- */
function langPath(path, lang) {
  const parts = path.split('/');
  if (parts[1]) parts[1] = lang;
  else parts.splice(1, 0, lang);
  return parts.join('/');
}

function alternates(path, langs) {
  const tags = [];
  for (const l of langs) {
    tags.push(
      `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL}${langPath(path, l)}"/>`,
    );
  }
  tags.push(
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${langPath(path, 'en')}"/>`,
  );
  return tags.join('\n');
}

const today = new Date().toISOString().slice(0, 10);
const articlePaths = new Set(articles.map((a) => a.path));
const urlEntries = [];

for (const lang of PAGE_LANG_CODES) {
  for (const p of STATIC_PATHS) {
    urlEntries.push({ path: `/${lang}${p}`, langs: PAGE_LANG_CODES });
  }
}
for (const a of articles) {
  urlEntries.push({ path: a.path, langs: ARTICLE_LANG_CODES });
}
for (const p of publications) {
  for (const lang of PAGE_LANG_CODES) urlEntries.push({ path: `/${lang}/news/${p.slug}`, langs: PAGE_LANG_CODES });
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlEntries
  .map(
    (u) => `  <url>
    <loc>${SITE_URL}${u.path}</loc>
    <lastmod>${today}</lastmod>
${alternates(u.path, u.langs)}
  </url>`,
  )
  .join('\n')}
</urlset>
`;
writeFileSync(join(dist, 'sitemap.xml'), sitemap);
console.log(`prerender: sitemap.xml — ${urlEntries.length} URLs`);

/* ---------- robots ---------- */
writeFileSync(
  join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
);
console.log('prerender: robots.txt');

/* ---------- ads.txt (AdSense monetization authorization) ---------- */
if (ADSENSE_CLIENT) {
  writeFileSync(
    join(dist, 'ads.txt'),
    `google.com, ${ADSENSE_PUB}, DIRECT, f08c47fec0942fa0\n`,
  );
  console.log(`prerender: ads.txt (${ADSENSE_PUB})`);
}
