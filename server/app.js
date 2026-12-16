/**
 * Express application factory — used by dev.js, prod.js and api/index.js (Vercel).
 * Data comes from the JSON bundle built by `npm run build:map`; when Supabase
 * env vars are present the store transparently switches to remote tables
 * (see store.js) without changing route handlers.
 */
import express from 'express';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { buildGraph, route as computeRoute, haversine } from '../shared/routing.js';
import { createStore } from './store.js';
import { notFoundHtml } from './notfound.js';

const here = dirname(fileURLToPath(import.meta.url));

/**
 * @param {object} [opts]
 * @param {string} [opts.dataPath] - map-data.json location.
 * @param {boolean} [opts.html404] - when true (Vercel catch-all), unknown
 *   non-API paths get the designed HTML 404 instead of JSON.
 */
export function createApp({ dataPath = join(here, 'data/map-data.json'), html404 = false } = {}) {
  const data = JSON.parse(readFileSync(dataPath, 'utf8'));
  const graph = buildGraph(data.ways);
  const store = createStore(data);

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

  const parsePoint = (v) => {
    if (!v) return null;
    const [lat, lon] = String(v).split(',').map(Number);
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
    return [lat, lon];
  };

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'soukalahadd', graphNodes: graph.nodes.size, built: data._meta.built });
  });

  app.get('/api/meta', (_req, res) => {
    res.json({ center: data.center, zoom: data.zoom, bounds: data.bounds, meta: data._meta });
  });

  app.get('/api/pois', (req, res) => {
    const { cat, inside, q } = req.query;
    let list = store.listPois();
    if (cat && cat !== 'all') list = list.filter((p) => p.cat === cat);
    if (inside === '1') list = list.filter((p) => p.inside);
    if (q) {
      const needle = String(q).toLowerCase();
      list = list.filter((p) => p.name && p.name.toLowerCase().includes(needle));
    }
    res.json({ pois: list });
  });

  app.get('/api/gates', (_req, res) => {
    res.json({ gates: store.listGates() });
  });

  app.get('/api/categories', (_req, res) => {
    res.json({ categories: store.listCategories() });
  });

  app.get('/api/products', (req, res) => {
    const { cat, gate } = req.query;
    let list = store.listProducts();
    if (cat) list = list.filter((p) => p.cat === cat);
    if (gate) list = list.filter((p) => String(p.gate) === String(gate));
    res.json({ products: list, currency: data.products.currency });
  });

  // Free-text search across POIs + gates (used by the map search box)
  app.get('/api/search', (req, res) => {
    const q = String(req.query.q || '').toLowerCase().trim();
    if (q.length < 2) return res.json({ results: [] });
    const results = [];
    for (const g of store.listGates()) {
      const hay = `${g.name.en} ${g.name.fr} ${g.name.ar} ${g.specialty.en}`.toLowerCase();
      if (hay.includes(q)) results.push({ kind: 'gate', id: g.n, name: g.name.en, specialty: g.specialty.en, lat: g.lat, lon: g.lng });
    }
    for (const p of store.listPois()) {
      if (p.name && p.name.toLowerCase().includes(q)) {
        results.push({ kind: 'poi', id: p.id, cat: p.cat, name: p.name, lat: p.lat, lon: p.lon });
      }
      if (results.length >= 20) break;
    }
    res.json({ results: results.slice(0, 20) });
  });

  // A→B itinerary: GET /api/route?from=lat,lon&to=lat,lon
  app.get('/api/route', (req, res) => {
    const from = parsePoint(req.query.from);
    const to = parsePoint(req.query.to);
    if (!from || !to) return res.status(400).json({ ok: false, reason: 'bad_points' });
    const result = computeRoute(graph, { from, to });
    if (!result.ok) return res.status(422).json(result);
    res.json({ ok: true, route: result.route });
  });

  app.post('/api/route', (req, res) => {
    const { from, to } = req.body || {};
    if (!Array.isArray(from) || !Array.isArray(to)) {
      return res.status(400).json({ ok: false, reason: 'bad_points' });
    }
    const result = computeRoute(graph, { from, to });
    if (!result.ok) return res.status(422).json(result);
    res.json({ ok: true, route: result.route });
  });

  // Reverse lookup: what is near this coordinate? (used by "you are here")
  app.get('/api/nearby', (req, res) => {
    const p = parsePoint(req.query.at);
    if (!p) return res.status(400).json({ ok: false });
    const near = store.listPois()
      .map((poi) => ({ poi, d: haversine(p, [poi.lat, poi.lon]) }))
      .filter((x) => x.d < 120)
      .sort((a, b) => a.d - b.d)
      .slice(0, 8)
      .map((x) => ({ ...x.poi, distance: Math.round(x.d) }));
    res.json({ near });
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

  // Graph stats (dev tooling) — must precede the 404 catch-all
  app.get('/api/graph/stats', (_req, res) => {
    res.json({ nodes: graph.nodes.size, edges: [...graph.adj.values()].reduce((a, b) => a + b.length, 0) / 2 });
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
