/**
 * Shared designed 404 page (used by server/prod.js and api/fallback.js).
 * Self-contained: no external assets, works as a plain string response.
 */
import { PAGE_LANG_CODES, ARTICLE_LANG_CODES } from '../shared/site.js';

export function notFoundHtml() {
  const links = PAGE_LANG_CODES.map(
    (l) =>
      `<a href="/${l}" lang="${l}"${l === 'ar' ? ' dir="rtl"' : ''}>${
        { en: 'English', fr: 'Français', ar: 'العربية', es: 'Español', de: 'Deutsch', it: 'Italiano' }[l]
      }</a>`,
  ).join(' · ');

  return `<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Page not found · Souk El Had, Agadir</title>
<style>
  body{margin:0;background:#f7f4ed;color:#242921;font:17px/1.6 system-ui,sans-serif;display:grid;place-items:center;min-height:100vh;text-align:center;padding:2rem}
  h1{font-family:Georgia,serif;font-size:clamp(2rem,6vw,3rem);margin:.3em 0}
  a{color:#34483a}
  .big{font-size:4rem}
  nav{margin-top:1.5rem;font-size:.95rem}
  .btn{display:inline-block;margin:.6rem .3rem 0;padding:.7em 1.3em;background:#34483a;color:#fcfaf6!important;border-radius:999px;text-decoration:none;font-weight:600}
</style>
</head>
<body>
  <div>
    <div class="big" aria-hidden="true">🧭</div>
    <h1>Page not found</h1>
    <p>The page you asked for does not exist. Try the map or the route planner.</p>
    <a class="btn" href="/en/map">Market map</a>
    <a class="btn" href="/en/route">Plan a route</a>
    <a class="btn" href="/en">Back to the start</a>
    <nav>${links}</nav>
  </div>
</body>
</html>`;
}

export { PAGE_LANG_CODES, ARTICLE_LANG_CODES };
