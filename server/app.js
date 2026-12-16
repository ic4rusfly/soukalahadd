/**
 * Express application factory — used by dev.js, prod.js and api/index.js (Vercel).
 *
 * The map client (soukmap, served at /app) ships its data as static JSON and
 * computes A→B itineraries entirely in the browser, so the server API only
 * persists saved itineraries — Supabase when SUPABASE_URL +
 * SUPABASE_SERVICE_ROLE_KEY are configured, an in-memory Map otherwise
 * (see store.js).
 */
import express from 'express';
import { createStore } from './store.js';
import { notFoundHtml } from './notfound.js';

export function createApp({ html404 = false } = {}) {
  const store = createStore();

  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  // Basic CORS for local cross-port dev (Vercel serves same-origin in prod)
  app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    if (req.method === 'OPTIONS') return res.sendStatus(204);
    next();
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'soukalahadd' });
  });

  // Itineraries (Supabase-backed when configured; in-memory otherwise)
  app.post('/api/itineraries', async (req, res) => {
    try {
      const saved = await store.saveItinerary(req.body || {});
      res.json({ ok: true, id: saved.id });
    } catch (err) {
      res.status(500).json({ ok: false, error: String(err.message || err) });
    }
  });

  app.get('/api/itineraries/:id', async (req, res) => {
    try {
      const it = await store.getItinerary(req.params.id);
      if (!it) return res.status(404).json({ ok: false });
      res.json({ ok: true, itinerary: it });
    } catch (err) {
      res.status(500).json({ ok: false, error: String(err.message || err) });
    }
  });

  // 404 for unknown API routes
  app.use('/api', (_req, res) => res.status(404).json({ ok: false, reason: 'not_found' }));

  // Vercel catch-all: unknown page paths arrive here (static files are
  // served by the CDN before rewrites) → designed HTML 404.
  if (html404) {
    app.use((_req, res) => {
      res.status(404).set('Content-Type', 'text/html; charset=utf-8').send(notFoundHtml());
    });
  }

  return app;
}
