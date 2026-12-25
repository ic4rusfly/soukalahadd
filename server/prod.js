/**
 * Production helper: serves the prerendered static site from dist/ plus the
 * Express API — the local mirror of the Vercel deployment.
 */
import express from 'express';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';
import { existsSync, statSync } from 'node:fs';
import { loadEnvFile } from './env.js';
import { createApp } from './app.js';
import { notFoundHtml } from './notfound.js';

// Load app-root .env (cPanel Passenger does not inject env vars).
// Real environment variables still win; .env only fills the gaps.
loadEnvFile();

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const port = Number(process.env.PORT || 3001);

if (!existsSync(join(dist, 'shell.html'))) {
  console.error('dist/index.html missing — run `npm run build` first.');
  process.exit(1);
}

const app = createApp();

// Prerendered pages (directory indexes + assets).
app.use(
  express.static(dist, {
    index: 'index.html',
    maxAge: '1h',
    setHeaders(res, path) {
      if (/\/assets\/.*\.(js|css|woff2|png|jpg|svg)$/.test(path)) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      }
    },
  }),
);

// Souk Al Ahed Map client (recovered soukmap build, embedded by MapPage in
// an iframe at /app) — same mapping the Vercel rewrites provide: the app's
// root-absolute asset paths point into dist/soukmap. The service worker /
// manifest are deliberately not mapped (a root-scoped service worker would
// hijack the whole site).
const soukRoot = join(dist, 'soukmap');
const soukIndex = join(soukRoot, 'index.html');
app.use((req, res, next) => {
  const p = req.path;
  if (p === '/map') return res.redirect(308, '/en/map');
  let file = null;
  if (p === '/app' || p === '/app/') {
    file = soukIndex;
  } else if (p === '/apple-icon.png' || p === '/favicon.ico' || p === '/icon.svg') {
    file = join(soukRoot, p.slice(1));
  } else if (p.startsWith('/_next/static/immutable/chunks/')) {
    file = join(soukRoot, 'chunks', p.slice('/_next/static/immutable/chunks/'.length));
  } else if (p.startsWith('/_next/static/immutable/media/')) {
    file = join(soukRoot, 'public', 'media', p.slice('/_next/static/immutable/media/'.length));
  } else if (p.startsWith('/d/')) {
    file = join(soukRoot, 'data', p);
  }
  if (!file || !existsSync(file) || !statSync(file).isFile()) return next();
  res.sendFile(file);
});

// Dynamic news articles (created in the admin panel after the build) are
// not prerendered — serve the SPA shell and let the client fetch the API.
const newsSlug = /^\/(en|fr|ar|es|de|it|pt|ru|zh|ja|ko|fa|tr|nl|hi)\/news\/([\w-]+)$/;
const adminPath = /^\/admin$/;
const adminLangPath = /^\/(en|fr|ar|es|de|it|pt|ru|zh|ja|ko|fa|tr|nl|hi)\/admin$/;
app.use((req, res, next) => {
  if (adminLangPath.test(req.path)) return res.redirect(308, '/admin');
  if ((newsSlug.test(req.path) || adminPath.test(req.path)) && existsSync(join(dist, 'shell.html'))) {
    return res.sendFile(join(dist, 'shell.html'));
  }
  next();
});

// Anything else → designed 404 (matches the Vercel fallback function).
app.use((req, res) => {
  res.status(404).type('html').send(notFoundHtml());
});

app.listen(port, '0.0.0.0', () => {
  console.log(`preview: http://localhost:${port} (static + /api)`);
});
