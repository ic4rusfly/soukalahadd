/**
 * Admin API: session auth (scrypt + HttpOnly cookie), failed-login lockout
 * with escalating timeouts, CSRF double-submit, honeypot + timing antibot,
 * users / publications / subscribers / settings management and the stats
 * aggregate. Mounted under /api/admin by app.js.
 */
import express from 'express';
import { createHash } from 'node:crypto';
import { verifyPassword, newToken } from './passwords.js';
import { mailEnabled, mailFrom, sendMail } from './mail.js';

const COOKIE = 'admin_session';
const CSRF_COOKIE = 'admin_csrf';
const SESSION_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours
const isProd = process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL);

/* failed-login lockout: per IP, escalating timeouts */
const BASE_LOCK = 30_000, MAX_LOCK = 15 * 60_000;
const attempts = new Map(); // ip → { count, lockedUntil }
function lockState(ip) {
  const a = attempts.get(ip) || { count: 0, lockedUntil: 0 };
  if (a.lockedUntil > Date.now()) {
    return { locked: true, retryAfter: Math.ceil((a.lockedUntil - Date.now()) / 1000) };
  }
  if (a.lockedUntil && a.lockedUntil <= Date.now()) {
    a.count = 0; a.lockedUntil = 0; // lock expired — reset
  }
  return { locked: false, ...a };
}
function recordFailure(ip) {
  const a = attempts.get(ip) || { count: 0, lockedUntil: 0 };
  a.count += 1;
  if (a.count >= 5) {
    const lock = Math.min(BASE_LOCK * 2 ** (a.count - 5), MAX_LOCK);
    a.lockedUntil = Date.now() + lock;
  }
  attempts.set(ip, a);
}
function clearFailures(ip) {
  attempts.delete(ip);
}

const sha256 = (v) => createHash('sha256').update(v).digest('hex');
const cookieOf = (req, name) =>
  (req.headers.cookie || '').split(/;\s*/).find((c) => c.startsWith(name + '='))?.slice(name.length + 1);

export function createAdminRouter({ adminStore, visits }) {
  const r = express.Router();
  const s = adminStore;

  /* ---------- helpers ---------- */
  const setCookie = (res, name, value, opts = {}) => {
    const parts = [`${name}=${value}`, 'Path=/', 'SameSite=Strict'];
    // HttpOnly by default; the CSRF cookie must stay JS-readable — the
    // double-submit pattern echoes it back in the X-CSRF-Token header.
    if (opts.httpOnly !== false) parts.push('HttpOnly');
    if (opts.maxAge) parts.push(`Max-Age=${Math.floor(opts.maxAge / 1000)}`);
    if (isProd) parts.push('Secure');
    const prev = res.getHeader('Set-Cookie');
    res.setHeader('Set-Cookie', [...(Array.isArray(prev) ? prev : prev ? [prev] : []), parts.join('; ')]);
  };

  async function currentUser(req) {
    const raw = cookieOf(req, COOKIE);
    if (!raw) return null;
    const sess = await s.getSession(sha256(raw));
    if (!sess || new Date(sess.expires_at) < new Date()) return null;
    const user = await s.getUserById(sess.user_id);
    return user || null;
  }

  async function requireAuth(req, res, next) {
    const user = await currentUser(req);
    if (!user) return res.status(401).json({ ok: false, error: 'unauthorized' });
    req.adminUser = user;
    next();
  }

  function requireAdmin(req, res, next) {
    if (req.adminUser?.role !== 'admin') return res.status(403).json({ ok: false, error: 'forbidden' });
    next();
  }

  function requireCsrf(req, res, next) {
    if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();
    // login issues the CSRF cookie — it is protected by honeypot + timing
    // + lockout instead; logout is safe to exempt.
    if (req.path === '/login' || req.path === '/logout') return next();
    const cookieToken = cookieOf(req, CSRF_COOKIE);
    const headerToken = req.headers['x-csrf-token'];
    if (!cookieToken || !headerToken || cookieToken !== headerToken) {
      return res.status(403).json({ ok: false, error: 'csrf' });
    }
    next();
  }

  r.use(requireCsrf);

  /* ---------- auth ---------- */
  r.post('/login', async (req, res) => {
    const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.ip || '?';
    const lock = lockState(ip);
    if (lock.locked) {
      return res.status(429).json({ ok: false, error: 'locked', retryAfter: lock.retryAfter });
    }

    const { email, password, website, elapsed } = req.body || {};
    // antibot: honeypot field must stay empty, form must have been open ≥ 2.5 s
    if (website) return res.status(400).json({ ok: false, error: 'bad_request' });
    if (!Number.isFinite(Number(elapsed)) || Number(elapsed) < 2500 || Number(elapsed) > 6 * 60 * 60 * 1000) {
      recordFailure(ip);
      return res.status(400).json({ ok: false, error: 'bad_request' });
    }
    if (!email || !password) return res.status(400).json({ ok: false, error: 'bad_request' });

    // first-run bootstrap: create the initial admin from env (production)
    if ((await s.countUsers()) === 0 && process.env.ADMIN_BOOTSTRAP_EMAIL && process.env.ADMIN_BOOTSTRAP_PASSWORD) {
      try {
        await s.createUser({
          email: process.env.ADMIN_BOOTSTRAP_EMAIL,
          password: process.env.ADMIN_BOOTSTRAP_PASSWORD,
          name: 'Admin',
          role: 'admin',
        });
      } catch { /* exists already */ }
    }
    const user = await s.getUserByEmail(email);
    const ok = user ? await verifyPassword(password, user.password_hash) : false;
    if (!ok) {
      recordFailure(ip);
      const st = lockState(ip);
      return res.status(401).json({
        ok: false,
        error: 'invalid',
        locked: st.locked || undefined,
        retryAfter: st.locked ? st.retryAfter : undefined,
        remaining: st.locked ? undefined : Math.max(0, 5 - (st.count || 0)),
      });
    }

    clearFailures(ip);
    await s.touchLogin(user.id);
    const token = newToken();
    const expiresAt = new Date(Date.now() + SESSION_TTL_MS).toISOString();
    await s.saveSession({ tokenHash: sha256(token), userId: user.id, expiresAt });
    setCookie(res, COOKIE, token, { maxAge: SESSION_TTL_MS });
    setCookie(res, CSRF_COOKIE, newToken(16), { maxAge: SESSION_TTL_MS, httpOnly: false });
    res.json({ ok: true, user: { email: user.email, name: user.name, role: user.role } });
  });

  r.get('/me', async (req, res) => {
    const user = await currentUser(req);
    if (!user) return res.status(401).json({ ok: false, error: 'unauthorized' });
    res.json({ ok: true, user: { email: user.email, name: user.name, role: user.role } });
  });

  r.post('/logout', async (req, res) => {
    const raw = cookieOf(req, COOKIE);
    if (raw) await s.deleteSession(sha256(raw));
    setCookie(res, COOKIE, '', { maxAge: 0 });
    setCookie(res, CSRF_COOKIE, '', { maxAge: 0 });
    res.json({ ok: true });
  });

  /* everything below needs a valid session */
  r.use(requireAuth);

  /* ---------- users (admin role only) ---------- */
  r.get('/users', requireAdmin, async (_req, res) => {
    res.json({ ok: true, users: await s.listUsers() });
  });

  r.post('/users', requireAdmin, async (req, res) => {
    const { email, password, name, role } = req.body || {};
    if (!email || !password || String(password).length < 10) {
      return res.status(400).json({ ok: false, error: 'password_too_short' });
    }
    try {
      res.json({ ok: true, user: await s.createUser({ email, password, name, role }) });
    } catch (e) {
      res.status(400).json({ ok: false, error: String(e.message || e) });
    }
  });

  r.patch('/users/:id', requireAdmin, async (req, res) => {
    try {
      const { password, role } = req.body || {};
      if (password) {
        if (String(password).length < 10) return res.status(400).json({ ok: false, error: 'password_too_short' });
        await s.updateUserPassword(req.params.id, password);
      }
      if (role) await s.updateUserRole(req.params.id, role);
      res.json({ ok: true });
    } catch (e) {
      res.status(400).json({ ok: false, error: String(e.message || e) });
    }
  });

  r.delete('/users/:id', requireAdmin, async (req, res) => {
    if (req.adminUser.id === req.params.id) {
      return res.status(400).json({ ok: false, error: 'cannot_delete_self' });
    }
    await s.deleteUser(req.params.id);
    res.json({ ok: true });
  });

  /* ---------- publications ---------- */
  r.get('/publications', async (_req, res) => {
    res.json({ ok: true, publications: await s.listPublications({ includeDrafts: true }) });
  });

  r.post('/publications', async (req, res) => {
    const { slug, title } = req.body || {};
    if (!slug || !title?.en) return res.status(400).json({ ok: false, error: 'slug_and_title_required' });
    const pub = await s.savePublication(req.body);
    res.json({ ok: true, publication: pub });
  });

  r.delete('/publications/:id', async (req, res) => {
    await s.deletePublication(req.params.id);
    res.json({ ok: true });
  });

  /* ---------- subscribers ---------- */
  r.get('/subscribers', async (_req, res) => {
    res.json({ ok: true, subscribers: await s.listSubscribers() });
  });

  r.delete('/subscribers/:email', async (req, res) => {
    await s.deleteSubscriber(req.params.email);
    res.json({ ok: true });
  });

  /* ---------- contact messages ---------- */
  r.get('/messages', async (req, res) => {
    const limit = Math.min(Math.max(Number(req.query.limit) || 200, 1), 500);
    res.json({ ok: true, messages: await s.listContactMessages(limit) });
  });

  r.delete('/messages/:id', async (req, res) => {
    await s.deleteContactMessage(req.params.id);
    res.json({ ok: true });
  });

  /* ---------- mails (compose via the configured SMTP) ---------- */
  r.get('/mail-status', async (_req, res) => {
    res.json({ ok: true, smtp: mailEnabled(), from: mailEnabled() ? mailFrom() : null });
  });

  // re-issue a fresh, JS-readable CSRF cookie for the current session — the
  // admin client calls this once and retries whenever the token went stale
  // (e.g. a cookie left over from a previous deployment).
  r.get('/csrf', (req, res) => {
    setCookie(res, CSRF_COOKIE, newToken(16), { maxAge: SESSION_TTL_MS, httpOnly: false });
    res.json({ ok: true });
  });

  r.post('/send-mail', async (req, res) => {
    const { to, subject, message } = req.body || {};
    const result = await sendMail({
      to,
      subject,
      text: message,
      html: `<div style="font:15px/1.6 -apple-system,Segoe UI,sans-serif;color:#242921;white-space:pre-wrap">${String(message || '')
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>`,
    });
    if (!result.sent) {
      const status = ['bad_email', 'bad_subject', 'bad_message'].includes(result.error) ? 400 : 502;
      return res.status(status).json({ ok: false, error: result.error || 'send_failed' });
    }
    res.json({ ok: true, sent: true, response: result.response || '' });
  });

  /* ---------- statistics ---------- */
  r.get('/stats', async (req, res) => {
    const days = Math.min(Math.max(Number(req.query.days) || 30, 1), 90);
    try {
      res.json({ ok: true, stats: await visits.summarize(days) });
    } catch (err) {
      res.status(500).json({ ok: false, error: String(err.message || err) });
    }
  });

  /* ---------- settings ---------- */
  r.get('/settings', async (_req, res) => {
    res.json({ ok: true, settings: await s.getSettings() });
  });

  r.post('/settings', requireAdmin, async (req, res) => {
    const allowed = {};
    for (const k of ['ga4_id', 'mail_provider', 'mail_from', 'smtp_host', 'smtp_port', 'smtp_user', 'mail_configured']) {
      if (k in (req.body || {})) allowed[k] = req.body[k];
    }
    res.json({ ok: true, settings: await s.setSettings(allowed) });
  });

  return r;
}
