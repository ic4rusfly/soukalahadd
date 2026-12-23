/**
 * Express application factory — used by dev.js, prod.js and api/index.js (Vercel).
 *
 * The map client (soukmap mirror in /map, served at /app) ships its data as
 * static JSON and computes A→B itineraries entirely in the browser. The
 * server API covers: saved itineraries (Supabase when configured, in-memory
 * otherwise), the privacy-friendly visit collector, the public publications
 * feed, newsletter subscribe, and the secured /api/admin router.
 */
import express from 'express';
import { createStore } from './store.js';
import { createAdminStore } from './adminStore.js';
import { createAdminRouter } from './admin.js';
import { createVisitsStore, createCollectHandler } from './visits.js';
import { notFoundHtml } from './notfound.js';

export function createApp({ html404 = false } = {}) {
  const store = createStore();
  const adminStore = createAdminStore();
  const visits = createVisitsStore();

  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  // Basic CORS for local cross-port dev (Vercel serves same-origin in prod)
  app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type,X-CSRF-Token');
    if (req.method === 'OPTIONS') return res.sendStatus(204);
    next();
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'soukalahadd' });
  });

  /* ---------- public API ---------- */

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

  // Privacy-friendly, cookieless visit beacon (feeds the /admin statistics)
  app.post('/api/collect', createCollectHandler({ visits }));

  // Public config for the client runtime (GA4 id set from the admin panel)
  app.get('/api/public-config', async (_req, res) => {
    try {
      const settings = await adminStore.getSettings();
      res.json({ ok: true, ga4Id: settings.ga4_id || null });
    } catch {
      res.json({ ok: true, ga4Id: null });
    }
  });

  // Published publications (news) — public feed
  app.get('/api/publications', async (_req, res) => {
    try {
      const pubs = await adminStore.listPublications({ includeDrafts: false });
      res.json({ ok: true, publications: pubs });
    } catch (err) {
      res.status(500).json({ ok: false, error: String(err.message || err) });
    }
  });

  app.get('/api/publications/:slug', async (req, res) => {
    try {
      const pub = await adminStore.getPublication(req.params.slug);
      if (!pub || pub.status !== 'published') return res.status(404).json({ ok: false });
      res.json({ ok: true, publication: pub });
    } catch (err) {
      res.status(500).json({ ok: false, error: String(err.message || err) });
    }
  });

  // Newsletter subscribe (honeypot-protected; sending is configured later)
  app.post('/api/subscribe', async (req, res) => {
    const { email, lang, website } = req.body || {};
    if (website) return res.json({ ok: true }); // honeypot: pretend success
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email))) {
      return res.status(400).json({ ok: false, error: 'bad_email' });
    }
    try {
      await adminStore.addSubscriber(email, lang);
      res.json({ ok: true });
    } catch (err) {
      res.status(500).json({ ok: false, error: String(err.message || err) });
    }
  });

  /* ---------- admin API (secure) ---------- */
  app.use('/api/admin', createAdminRouter({ adminStore, visits }));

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
