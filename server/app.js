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
import { sendContactNotification, sendContactAutoreply } from './mail.js';
import { verifyCaptcha, captchaConfigured } from './captcha.js';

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

  // Public config for the client runtime (GA4 id set from the admin panel,
  // reCAPTCHA v3 site key set via env)
  app.get('/api/public-config', async (_req, res) => {
    try {
      const settings = await adminStore.getSettings();
      res.json({
        ok: true,
        // GA4 id: admin-panel setting wins, then GA4_ID env, then the baked default
        ga4Id: settings.ga4_id || process.env.GA4_ID || 'G-8XJB0KHEVC',
        recaptchaSiteKey: process.env.RECAPTCHA_SITE_KEY || null,
        adsenseClient: process.env.ADSENSE_CLIENT || null,
      });
    } catch {
      res.json({
        ok: true,
        ga4Id: process.env.GA4_ID || 'G-8XJB0KHEVC',
        recaptchaSiteKey: process.env.RECAPTCHA_SITE_KEY || null,
        adsenseClient: process.env.ADSENSE_CLIENT || null,
      });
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

  // Newsletter subscribe (honeypot-protected; reCAPTCHA v3 when configured)
  app.post('/api/subscribe', async (req, res) => {
    const { email, lang, website, captcha } = req.body || {};
    if (website) return res.json({ ok: true }); // honeypot: pretend success
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email))) {
      return res.status(400).json({ ok: false, error: 'bad_email' });
    }
    if (captchaConfigured()) {
      const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.ip || '';
      if (!(await verifyCaptcha(captcha, 'subscribe', ip))) {
        return res.status(400).json({ ok: false, error: 'captcha' });
      }
    }
    try {
      await adminStore.addSubscriber(email, lang);
      res.json({ ok: true });
    } catch (err) {
      res.status(500).json({ ok: false, error: String(err.message || err) });
    }
  });

  // Contact form (honeypot + rate limit + reCAPTCHA v3 when configured).
  // Messages are always stored; email delivery activates once SMTP_* env
  // vars are set (scaffold mode until then).
  const contactHits = new Map(); // ip → [timestamps within the last hour]
  const CONTACT_LIMIT = 5;
  const CONTACT_WINDOW = 60 * 60 * 1000;

  function contactLimited(ip) {
    const now = Date.now();
    const hits = (contactHits.get(ip) || []).filter((t) => now - t < CONTACT_WINDOW);
    contactHits.set(ip, hits);
    if (hits.length >= CONTACT_LIMIT) return true;
    hits.push(now);
    if (contactHits.size > 5000) contactHits.clear(); // bounded
    return false;
  }

  app.post('/api/contact', async (req, res) => {
    const { name, email, subject, message, lang, website, captcha } = req.body || {};
    const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.ip || '?';

    if (website) return res.json({ ok: true }); // honeypot: pretend success

    // validation — lenient on name/subject, strict on email/message
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email)) || String(email).length > 255) {
      return res.status(400).json({ ok: false, error: 'bad_email' });
    }
    const text = String(message || '');
    if (text.trim().length < 10 || text.length > 4000) {
      return res.status(400).json({ ok: false, error: 'bad_message' });
    }
    if (String(name || '').length > 120 || String(subject || '').length > 200) {
      return res.status(400).json({ ok: false, error: 'bad_message' });
    }
    if (contactLimited(ip)) {
      return res.status(429).json({ ok: false, error: 'rate_limited' });
    }
    if (!(await verifyCaptcha(captcha, 'contact', ip))) {
      return res.status(400).json({ ok: false, error: 'captcha' });
    }

    const row = {
      name: String(name || '').trim().slice(0, 120) || null,
      email: String(email).trim().toLowerCase().slice(0, 255),
      subject: String(subject || '').trim().slice(0, 200) || null,
      message: text.trim(),
      lang: String(lang || '').slice(0, 5),
      ip: ip.slice(0, 64),
      at: new Date().toISOString(),
    };

    try {
      await adminStore.addContactMessage(row);
    } catch (err) {
      return res.status(500).json({ ok: false, error: String(err.message || err) });
    }

    // mail delivery is best-effort and never blocks the response
    const [notified, receipt] = await Promise.all([
      sendContactNotification(row).catch(() => ({ sent: false })),
      sendContactAutoreply(row).catch(() => ({ sent: false })),
    ]);

    res.json({ ok: true, sent: Boolean(notified.sent && receipt.sent) });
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
