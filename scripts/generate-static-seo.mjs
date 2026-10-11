import { stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const configured = process.env.SITE_URL?.trim();

if (!configured) {
  throw new Error('Set SITE_URL to the real public site address before generating static sitemap.xml and robots.txt.');
}

let site;
try {
  site = new URL(configured);
} catch {
  throw new Error('SITE_URL must be a valid absolute http or https URL.');
}
if (!['http:', 'https:'].includes(site.protocol) || !site.hostname || site.username || site.password || site.search || site.hash) {
  throw new Error('SITE_URL must be a public http or https URL without credentials, query or fragment.');
}

const basePath = site.pathname.replace(/\/+$/, '');
const routes = [
  '', 'visit/', 'planner/', 'market/', 'map/', 'wayfinding/', 'field-notes/', 'faq/',
  'explore/', 'souk/', 'history/', 'culture/', 'agriculture/', 'nearby/', 'privacy/', 'terms/'
];
const xmlEscape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');
const urls = await Promise.all(routes.map(async (route) => {
  const page = path.join(root, route, 'index.html');
  const details = await stat(page);
  if (!details.isFile()) throw new Error(`Missing route file: ${page}`);
  const publicPath = `${basePath}/${route}`.replace(/\/+/g, '/');
  const location = `${site.origin}${publicPath.startsWith('/') ? publicPath : `/${publicPath}`}`;
  const lastmod = details.mtime.toISOString().slice(0, 10);
  return `  <url>\n    <loc>${xmlEscape(location)}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`;
}));

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls,
  '</urlset>',
  ''
].join('\n');
const publicRoot = `${site.origin}${basePath}`;
const robots = [
  'User-agent: *',
  'Allow: /',
  `Disallow: ${basePath}/api/`,
  '',
  `Sitemap: ${publicRoot}/sitemap.xml`,
  ''
].join('\n');

await Promise.all([
  writeFile(path.join(root, 'sitemap.xml'), sitemap, 'utf8'),
  writeFile(path.join(root, 'robots.txt'), robots, 'utf8')
]);
console.log(`Generated sitemap.xml and robots.txt for ${site.origin}${basePath}/`);
