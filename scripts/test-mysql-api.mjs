/**
 * End-to-end API test for the MySQL driver paths (no real MySQL needed —
 * `mysql2/promise` is redirected to an in-memory engine that validates every
 * statement, placeholder count and row mapping). Run:
 *
 *   node scripts/test-mysql-api.mjs
 *
 * Exercises the full API surface through the real Express app: itineraries,
 * visit collection + stats, subscribers, publications (draft/publish),
 * settings, admin auth (bootstrap → login → CSRF → users CRUD → logout).
 */
import { register } from 'node:module';
import assert from 'node:assert/strict';

register('./test-mysql-shim-loader.mjs', import.meta.url);

process.env.DB_HOST ||= 'localhost';
process.env.DB_USER ||= 'test';
process.env.DB_NAME ||= 'test';
process.env.DB_PASS ||= 'test';
process.env.NODE_ENV = 'production';
process.env.ADMIN_BOOTSTRAP_EMAIL = 'admin@soukelahad.ma';
process.env.ADMIN_BOOTSTRAP_PASSWORD = 'Khatam13!SoukGrandePorte';

const { createApp } = await import('../server/app.js');
const { __tables, __reset } = await import('./test-mysql-shim-engine.mjs');

__reset();
const app = createApp();
const server = app.listen(0, '127.0.0.1');
await new Promise((resolve) => server.on('listening', resolve));
const base = `http://127.0.0.1:${server.address().port}`;

let passed = 0;
const ok = (name) => { passed += 1; console.log(`  ✓ ${name}`); };

async function req(method, path, { body, cookies = {}, csrf, expectStatus } = {}) {
  const headers = {};
  if (body !== undefined) headers['content-type'] = 'application/json';
  if (Object.keys(cookies).length) headers.cookie = Object.entries(cookies).map(([k, v]) => `${k}=${v}`).join('; ');
  if (csrf) headers['x-csrf-token'] = csrf;
  const res = await fetch(base + path, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    redirect: 'manual',
  });
  if (expectStatus) assert.equal(res.status, expectStatus, `${method} ${path} → ${res.status}`);
  let json = null;
  try { json = await res.json(); } catch { /* non-JSON */ }
  return { res, json };
}

const jar = (res) => {
  const out = {};
  for (const c of res.headers.getSetCookie?.() || []) {
    const [pair] = c.split(';');
    const eq = pair.indexOf('=');
    out[pair.slice(0, eq)] = pair.slice(eq + 1);
  }
  return out;
};

/* ---------------- public API ---------------- */
{
  const { json } = await req('GET', '/api/health', { expectStatus: 200 });
  assert.equal(json.ok, true);
  ok('health');
}
let itineraryId;
{
  const { json } = await req('POST', '/api/itineraries', {
    expectStatus: 200,
    body: {
      lang: 'fr',
      from: [30.4128, -9.5796], to: [30.4237, -9.5897],
      fromLabel: 'Gate 1', toLabel: 'Kasbah',
      distance: 1900, duration: 24,
      steps: [{ text: 'Head north', km: 0.4 }, { text: 'Turn left', km: 1.1 }],
    },
  });
  assert.equal(json.ok, true);
  itineraryId = json.id;
  ok(`itineraries save (${itineraryId})`);
}
{
  const { json } = await req('GET', `/api/itineraries/${itineraryId}`, { expectStatus: 200 });
  const it = json.itinerary;
  assert.equal(it.lang, 'fr');
  assert.equal(it.from_lat, 30.4128);
  assert.equal(it.distance, 1900);
  assert.ok(Array.isArray(it.steps) && it.steps.length === 2, 'steps round-trip');
  assert.ok(it.created_at.startsWith(new Date().toISOString().slice(0, 10)), 'created_at ISO');
  ok('itineraries get (dates ISO, steps parsed)');
}
{
  const { json } = await req('GET', '/api/itineraries/does-not-exist', { expectStatus: 404 });
  assert.equal(json.ok, false);
  ok('itineraries 404');
}
{
  for (const p of ['/en/', '/fr/news/agadir-1960-earthquake-rebirth/', '/ar/']) {
    await req('POST', '/api/collect', {
      expectStatus: 200,
      body: { path: p, ref: p === '/en/' ? '' : 'https://www.google.com/search?q=souk', lang: p.slice(1, 3), utm: '', screen: '390x844' },
    });
  }
  ok('collect ×3');
}
{
  const { res } = await req('POST', '/api/subscribe', {
    expectStatus: 200,
    body: { email: 'Tourist@Example.com', lang: 'de' },
  });
  assert.equal(res.status, 200);
  await req('POST', '/api/subscribe', {
    expectStatus: 200,
    body: { email: 'tourist@example.com', lang: 'es' }, // upsert — same email
  });
  assert.equal(__tables().get('subscribers').length, 1, 'subscriber upsert single row');
  assert.equal(__tables().get('subscribers')[0].lang, 'es', 'subscriber lang updated');
  ok('subscribe + upsert');
}
{
  await req('POST', '/api/subscribe', { expectStatus: 400, body: { email: 'not-an-email' } });
  ok('subscribe rejects bad email');
}
{
  const { json } = await req('GET', '/api/public-config', { expectStatus: 200 });
  assert.equal(json.ok, true);
  ok('public-config');
}
{
  const { json } = await req('GET', '/api/publications', { expectStatus: 200 });
  assert.deepEqual(json.publications, []);
  ok('publications empty feed');
}

/* ---------------- contact form ---------------- */
{
  const { json } = await req('POST', '/api/contact', {
    expectStatus: 200,
    body: { name: 'Test Visitor', email: 'Visitor@Example.com', subject: 'Map feedback', message: 'The itinerary feature is great, thank you!', lang: 'fr' },
  });
  assert.equal(json.ok, true);
  assert.equal(json.sent, false, 'SMTP not configured → scaffold mode');
  const rows = __tables().get('contact_messages');
  assert.equal(rows.length, 1);
  assert.equal(rows[0].email, 'visitor@example.com', 'email lowercased');
  assert.equal(rows[0].status, 'new');
  ok('contact → stored (scaffold mode, email lowercased)');
}
{
  // honeypot must pretend success and store nothing
  await req('POST', '/api/contact', {
    expectStatus: 200,
    body: { email: 'bot@example.com', message: 'spam spam spam spam', website: 'http://spam.example' },
  });
  assert.equal(__tables().get('contact_messages').length, 1);
  ok('contact honeypot → fake success, no row');
}
{
  await req('POST', '/api/contact', { expectStatus: 400, body: { email: 'nope', message: 'long enough message here' } });
  await req('POST', '/api/contact', { expectStatus: 400, body: { email: 'ok@example.com', message: 'short' } });
  ok('contact rejects bad email / short message');
}
let msgId;
{
  const { json } = await req('GET', '/api/public-config', { expectStatus: 200 });
  assert.equal(json.recaptchaSiteKey, null, 'captcha unset → site key null');
  ok('public-config exposes captcha key slot');
}

/* ---------------- admin auth ---------------- */
{
  const { res, json } = await req('GET', '/api/admin/me', { expectStatus: 401 });
  assert.equal(json.error, 'unauthorized');
  ok('me without session → 401');
}
let csrfToken, sessionCookies;
{
  const { json } = await req('POST', '/api/admin/login', {
    expectStatus: 401,
    body: { email: 'admin@soukelahad.ma', password: 'wrong-password', elapsed: 3000 },
  });
  assert.equal(json.error, 'invalid');
  assert.equal(json.remaining, 4);
  ok('login wrong password → 401 + remaining attempts');
}
{
  const { res, json } = await req('POST', '/api/admin/login', {
    expectStatus: 200,
    body: { email: 'admin@soukelahad.ma', password: 'Khatam13!SoukGrandePorte', elapsed: 3000 },
  });
  assert.equal(json.ok, true);
  assert.equal(json.user.role, 'admin');
  const c = jar(res);
  assert.ok(c.admin_session && c.admin_csrf);
  csrfToken = c.admin_csrf;
  sessionCookies = c;
  ok('bootstrap admin created + login sets session + CSRF cookies');
}
{
  const { json } = await req('GET', '/api/admin/me', { cookies: sessionCookies, expectStatus: 200 });
  assert.equal(json.user.email, 'admin@soukelahad.ma');
  ok('me with session');
}
{
  const { json } = await req('POST', '/api/admin/publications', {
    cookies: sessionCookies, expectStatus: 403, body: { slug: 'x' }, // CSRF token missing
  });
  assert.equal(json.error, 'csrf');
  ok('CSRF rejection without header');
}
{
  const { json } = await req('GET', '/api/admin/messages', { cookies: sessionCookies, csrf: csrfToken, expectStatus: 200 });
  assert.equal(json.messages.length, 1);
  assert.equal(json.messages[0].subject, 'Map feedback');
  assert.ok(!('ip' in json.messages[0]), 'no ip leak in admin list');
  msgId = json.messages[0].id;
  ok('admin can list contact messages');
}
{
  await req('DELETE', `/api/admin/messages/${msgId}`, { cookies: sessionCookies, csrf: csrfToken, expectStatus: 200 });
  const { json } = await req('GET', '/api/admin/messages', { cookies: sessionCookies, csrf: csrfToken, expectStatus: 200 });
  assert.equal(json.messages.length, 0);
  ok('admin can delete contact messages');
}

/* ---------------- publications ---------------- */
let pubId, draftId;
{
  const { json } = await req('POST', '/api/admin/publications', {
    cookies: sessionCookies, csrf: csrfToken, expectStatus: 200,
    body: {
      slug: 'test-zellige-post', category: 'culture', status: 'published', author: 'Test',
      title: { en: 'Zellige test', ar: 'اختبار الزليج' },
      excerpt: { en: 'Excerpt', fr: 'Extrait' },
      body_md: { en: '# Zellige\n\nBody text.', ar: 'نص' },
    },
  });
  assert.equal(json.ok, true);
  pubId = json.publication.id;
  assert.ok(/^[0-9a-f-]{36}$/.test(pubId), 'uuid id');
  assert.equal(json.publication.title.ar, 'اختبار الزليج');
  ok('publication create (published)');
}
{
  const { json } = await req('POST', '/api/admin/publications', {
    cookies: sessionCookies, csrf: csrfToken, expectStatus: 200,
    body: {
      slug: 'test-draft-post', status: 'draft',
      title: { en: 'Draft post' }, body_md: { en: 'Draft body' },
    },
  });
  draftId = json.publication.id;
  ok('publication create (draft)');
}
{
  const { json } = await req('GET', '/api/publications', { expectStatus: 200 });
  assert.equal(json.publications.length, 1);
  assert.equal(json.publications[0].slug, 'test-zellige-post');
  const { json: single } = await req('GET', '/api/publications/test-zellige-post', { expectStatus: 200 });
  assert.equal(single.publication.body_md.en.includes('# Zellige'), true);
  await req('GET', '/api/publications/test-draft-post', { expectStatus: 404 });
  ok('public feed hides drafts; slug lookup works');
}
{
  const { json } = await req('GET', '/api/admin/publications', { cookies: sessionCookies, csrf: csrfToken, expectStatus: 200 });
  assert.equal(json.publications.length, 2);
  ok('admin list includes drafts');
}

/* ---------------- settings ---------------- */
{
  const { json } = await req('POST', '/api/admin/settings', {
    cookies: sessionCookies, csrf: csrfToken, expectStatus: 200,
    body: { ga4_id: 'G-TEST123', mail_provider: 'smtp', mail_configured: false },
  });
  assert.equal(json.settings.ga4_id, 'G-TEST123');
  const { json: cfg } = await req('GET', '/api/public-config', { expectStatus: 200 });
  assert.equal(cfg.ga4Id, 'G-TEST123');
  ok('settings upsert → public-config picks up GA4 id');
}

/* ---------------- stats ---------------- */
{
  const { json } = await req('GET', '/api/admin/stats?days=7', { cookies: sessionCookies, csrf: csrfToken, expectStatus: 200 });
  assert.equal(json.ok, true);
  assert.equal(json.stats.total, 3);
  assert.equal(json.stats.series.length, 7);
  assert.ok(json.stats.pages.some((p) => p.label === '/en/'));
  ok('stats aggregate from MySQL rows');
}

/* ---------------- users CRUD ---------------- */
let editorId;
{
  const { json } = await req('POST', '/api/admin/users', {
    cookies: sessionCookies, csrf: csrfToken, expectStatus: 200,
    body: { email: 'editor2@soukelahad.ma', password: 'EditorPass#2026', name: 'Editor Two', role: 'editor' },
  });
  editorId = json.user.id;
  const { json: list } = await req('GET', '/api/admin/users', { cookies: sessionCookies, csrf: csrfToken, expectStatus: 200 });
  assert.equal(list.users.length, 2);
  assert.ok(!('password_hash' in list.users[0]), 'no hash leak');
  ok('user create + list (no hash leak)');
}
{
  await req('PATCH', `/api/admin/users/${editorId}`, {
    cookies: sessionCookies, csrf: csrfToken, expectStatus: 200,
    body: { role: 'admin' },
  });
  const rows = __tables().get('admin_users').find((u) => u.id === editorId);
  assert.equal(rows.role, 'admin');
  await req('PATCH', `/api/admin/users/${editorId}`, {
    cookies: sessionCookies, csrf: csrfToken, expectStatus: 200,
    body: { password: 'ChangedPass#2026' },
  });
  await req('DELETE', `/api/admin/users/${editorId}`, {
    cookies: sessionCookies, csrf: csrfToken, expectStatus: 200,
  });
  const { json: list } = await req('GET', '/api/admin/users', { cookies: sessionCookies, csrf: csrfToken, expectStatus: 200 });
  assert.equal(list.users.length, 1);
  ok('user patch (role/password) + delete');
}
{
  await req('POST', '/api/admin/users', {
    cookies: sessionCookies, csrf: csrfToken, expectStatus: 400,
    body: { email: 'short@soukelahad.ma', password: 'short', role: 'editor' },
  });
  ok('password policy enforced');
}

/* ---------------- subscribers + publications delete ---------------- */
{
  const { json } = await req('GET', '/api/admin/subscribers', { cookies: sessionCookies, csrf: csrfToken, expectStatus: 200 });
  assert.equal(json.subscribers.length, 1);
  await req('DELETE', '/api/admin/subscribers/tourist@example.com', { cookies: sessionCookies, csrf: csrfToken, expectStatus: 200 });
  await req('DELETE', `/api/admin/publications/${draftId}`, { cookies: sessionCookies, csrf: csrfToken, expectStatus: 200 });
  await req('DELETE', `/api/admin/publications/${pubId}`, { cookies: sessionCookies, csrf: csrfToken, expectStatus: 200 });
  const { json: after } = await req('GET', '/api/admin/publications', { cookies: sessionCookies, csrf: csrfToken, expectStatus: 200 });
  assert.equal(after.publications.length, 0);
  ok('subscribers list/delete + publication delete');
}

/* ---------------- logout ---------------- */
{
  await req('POST', '/api/admin/logout', { cookies: sessionCookies, csrf: csrfToken, expectStatus: 200 });
  await req('GET', '/api/admin/me', { cookies: sessionCookies, expectStatus: 401 });
  ok('logout invalidates session');
}

server.close();
console.log(`\nMYSQL DRIVER TESTS: ${passed} passed`);
