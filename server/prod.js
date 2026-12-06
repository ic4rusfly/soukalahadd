/**
 * Production helper: serves the prerendered static site from dist/ plus the
 * Express API — the local mirror of the Vercel deployment.
 */
import express from 'express';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';
import { existsSync } from 'node:fs';
import { createApp } from './app.js';
import { notFoundHtml } from './notfound.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const port = Number(process.env.PORT || 3001);

if (!existsSync(join(dist, 'index.html'))) {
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

// Anything else → designed 404 (matches the Vercel fallback function).
app.use((req, res) => {
  res.status(404).type('html').send(notFoundHtml());
});

app.listen(port, '0.0.0.0', () => {
  console.log(`preview: http://localhost:${port} (static + /api)`);
});
