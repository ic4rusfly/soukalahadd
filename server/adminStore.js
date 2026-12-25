/**
 * Admin data-access layer.
 *
 * Driver priority: MySQL (cPanel, DB_* env — deploy/mysql-schema.sql) →
 * Supabase (SUPABASE_* env, see supabase/migrations/0002_admin.sql) →
 * JSON file store under server/data/admin/ (gitignored) so the admin panel
 * works in local/dev out of the box. Same interface either way.
 */
import { randomUUID } from 'node:crypto';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';
import { hashPassword } from './passwords.js';
import { hasMySQL, query, iso, jparse } from './mysql.js';

const here = dirname(fileURLToPath(import.meta.url));
const fileDir = join(here, 'data', 'admin');
const FILES = {
  users: join(fileDir, 'users.json'),
  sessions: join(fileDir, 'sessions.json'),
  publications: join(fileDir, 'publications.json'),
  subscribers: join(fileDir, 'subscribers.json'),
  settings: join(fileDir, 'settings.json'),
  contacts: join(fileDir, 'contacts.json'),
};

const hasSupabase = () =>
  Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);

let sb = null;
function supabase() {
  if (!sb) {
    sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
      auth: { persistSession: false },
    });
  }
  return sb;
}

/* ---------- tiny file store ---------- */
async function fRead(name, fallback) {
  try {
    if (!existsSync(FILES[name])) return fallback;
    return JSON.parse(await readFile(FILES[name], 'utf8'));
  } catch {
    return fallback;
  }
}
async function fWrite(name, data) {
  await mkdir(fileDir, { recursive: true });
  await writeFile(FILES[name], JSON.stringify(data, null, 1));
}

export function createAdminStore() {
  /* ================= users ================= */
  async function listUsers() {
    if (hasMySQL()) {
      const rows = await query(
        'SELECT id, email, name, role, created_at, last_login_at FROM admin_users ORDER BY created_at DESC',
      );
      return rows.map((r) => ({ ...r, created_at: iso(r.created_at), last_login_at: iso(r.last_login_at) }));
    }
    if (hasSupabase()) {
      const { data, error } = await supabase()
        .from('admin_users')
        .select('id,email,name,role,created_at,last_login_at');
      if (error) throw error;
      return data;
    }
    const users = await fRead('users', []);
    return users.map(({ password_hash, ...u }) => u);
  }

  async function getUserByEmail(email) {
    const e = String(email).trim().toLowerCase();
    if (hasMySQL()) {
      const rows = await query('SELECT * FROM admin_users WHERE email = ? LIMIT 1', [e]);
      if (!rows.length) return null;
      const r = rows[0];
      return { ...r, created_at: iso(r.created_at), last_login_at: iso(r.last_login_at) };
    }
    if (hasSupabase()) {
      const { data, error } = await supabase()
        .from('admin_users')
        .select('*')
        .eq('email', e)
        .maybeSingle();
      if (error) throw error;
      return data;
    }
    const users = await fRead('users', []);
    return users.find((u) => u.email === e) || null;
  }

  async function getUserById(id) {
    if (hasMySQL()) {
      const rows = await query('SELECT * FROM admin_users WHERE id = ? LIMIT 1', [id]);
      if (!rows.length) return null;
      const r = rows[0];
      return { ...r, created_at: iso(r.created_at), last_login_at: iso(r.last_login_at) };
    }
    if (hasSupabase()) {
      const { data, error } = await supabase()
        .from('admin_users')
        .select('*')
        .eq('id', id)
        .maybeSingle();
      if (error) throw error;
      return data;
    }
    const users = await fRead('users', []);
    return users.find((u) => u.id === id) || null;
  }

  async function createUser({ email, password, name, role = 'editor' }) {
    const e = String(email).trim().toLowerCase();
    if (await getUserByEmail(e)) throw new Error('email_exists');
    const row = {
      id: randomUUID(),
      email: e,
      name: name || e.split('@')[0],
      role: role === 'admin' ? 'admin' : 'editor',
      password_hash: await hashPassword(password),
      created_at: new Date().toISOString(),
      last_login_at: null,
    };
    if (hasMySQL()) {
      await query(
        'INSERT INTO admin_users (id, email, name, role, password_hash, created_at) VALUES (?, ?, ?, ?, ?, ?)',
        [row.id, row.email, row.name, row.role, row.password_hash, new Date(row.created_at)],
      );
    } else if (hasSupabase()) {
      const { error } = await supabase().from('admin_users').insert(row);
      if (error) throw error;
    } else {
      const users = await fRead('users', []);
      users.push(row);
      await fWrite('users', users);
    }
    const { password_hash, ...safe } = row;
    return safe;
  }

  async function updateUserPassword(id, password) {
    const hash = await hashPassword(password);
    if (hasMySQL()) {
      await query('UPDATE admin_users SET password_hash = ? WHERE id = ?', [hash, id]);
    } else if (hasSupabase()) {
      const { error } = await supabase().from('admin_users').update({ password_hash: hash }).eq('id', id);
      if (error) throw error;
    } else {
      const users = await fRead('users', []);
      const u = users.find((x) => x.id === id);
      if (!u) throw new Error('not_found');
      u.password_hash = hash;
      await fWrite('users', users);
    }
  }

  async function updateUserRole(id, role) {
    const r = role === 'admin' ? 'admin' : 'editor';
    if (hasMySQL()) {
      await query('UPDATE admin_users SET role = ? WHERE id = ?', [r, id]);
    } else if (hasSupabase()) {
      const { error } = await supabase().from('admin_users').update({ role: r }).eq('id', id);
      if (error) throw error;
    } else {
      const users = await fRead('users', []);
      const u = users.find((x) => x.id === id);
      if (!u) throw new Error('not_found');
      u.role = r;
      await fWrite('users', users);
    }
  }

  async function deleteUser(id) {
    if (hasMySQL()) {
      await query('DELETE FROM admin_users WHERE id = ?', [id]);
    } else if (hasSupabase()) {
      const { error } = await supabase().from('admin_users').delete().eq('id', id);
      if (error) throw error;
    } else {
      const users = (await fRead('users', [])).filter((u) => u.id !== id);
      await fWrite('users', users);
    }
  }

  async function touchLogin(id) {
    const at = new Date().toISOString();
    if (hasMySQL()) {
      await query('UPDATE admin_users SET last_login_at = ? WHERE id = ?', [new Date(at), id]);
    } else if (hasSupabase()) {
      await supabase().from('admin_users').update({ last_login_at: at }).eq('id', id);
    } else {
      const users = await fRead('users', []);
      const u = users.find((x) => x.id === id);
      if (u) { u.last_login_at = at; await fWrite('users', users); }
    }
  }

  async function countUsers() {
    if (hasMySQL()) {
      const rows = await query('SELECT COUNT(*) AS n FROM admin_users');
      return Number(rows[0].n);
    }
    return (await listUsers()).length;
  }

  /* ================= sessions ================= */
  async function saveSession({ tokenHash, userId, expiresAt }) {
    const row = { token_hash: tokenHash, user_id: userId, expires_at: expiresAt, created_at: new Date().toISOString() };
    if (hasMySQL()) {
      await query(
        'INSERT INTO admin_sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)',
        [row.token_hash, row.user_id, new Date(row.expires_at), new Date(row.created_at)],
      );
    } else if (hasSupabase()) {
      const { error } = await supabase().from('admin_sessions').insert(row);
      if (error) throw error;
    } else {
      const list = await fRead('sessions', []);
      list.push(row);
      await fWrite('sessions', list.slice(-2000));
    }
  }

  async function getSession(tokenHash) {
    if (hasMySQL()) {
      const rows = await query('SELECT * FROM admin_sessions WHERE token_hash = ? LIMIT 1', [tokenHash]);
      if (!rows.length) return null;
      const r = rows[0];
      return { ...r, expires_at: iso(r.expires_at), created_at: iso(r.created_at) };
    }
    if (hasSupabase()) {
      const { data, error } = await supabase()
        .from('admin_sessions').select('*').eq('token_hash', tokenHash).maybeSingle();
      if (error) throw error;
      return data;
    }
    const list = await fRead('sessions', []);
    return list.find((s) => s.token_hash === tokenHash) || null;
  }

  async function deleteSession(tokenHash) {
    if (hasMySQL()) {
      await query('DELETE FROM admin_sessions WHERE token_hash = ?', [tokenHash]);
    } else if (hasSupabase()) {
      await supabase().from('admin_sessions').delete().eq('token_hash', tokenHash);
    } else {
      const list = (await fRead('sessions', [])).filter((s) => s.token_hash !== tokenHash);
      await fWrite('sessions', list);
    }
  }

  /* ================= publications ================= */
  function normalizePub(row) {
    return {
      id: row.id,
      slug: row.slug,
      category: row.category || 'news',
      cover_image: row.cover_image || null,
      cover_credit: row.cover_credit || null,
      status: row.status === 'published' ? 'published' : 'draft',
      author: row.author || null,
      published_at: row.published_at || null,
      created_at: row.created_at,
      updated_at: row.updated_at,
      // primary language + per-language translations
      title: row.title || {},
      excerpt: row.excerpt || {},
      body_md: row.body_md || {},
    };
  }

  /** Map a MySQL publications row to the shape normalizePub expects. */
  function pubFromMysql(r) {
    return normalizePub({
      id: r.id,
      slug: r.slug,
      category: r.category,
      cover_image: r.cover_image,
      cover_credit: r.cover_credit,
      status: r.status,
      author: r.author,
      published_at: iso(r.published_at),
      created_at: iso(r.created_at),
      updated_at: iso(r.updated_at),
      title: jparse(r.title, {}),
      excerpt: jparse(r.excerpt, {}),
      body_md: jparse(r.body_md, {}),
    });
  }

  async function listPublications({ includeDrafts = false } = {}) {
    if (hasMySQL()) {
      const rows = includeDrafts
        ? await query('SELECT * FROM publications ORDER BY created_at DESC')
        : await query("SELECT * FROM publications WHERE status = 'published' ORDER BY created_at DESC");
      return rows.map(pubFromMysql);
    }
    if (hasSupabase()) {
      let q = supabase().from('publications').select('*').order('created_at', { ascending: false });
      if (!includeDrafts) q = q.eq('status', 'published');
      const { data, error } = await q;
      if (error) throw error;
      return data.map(normalizePub);
    }
    const list = await fRead('publications', []);
    return list
      .map(normalizePub)
      .filter((p) => includeDrafts || p.status === 'published')
      .sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
  }

  async function getPublication(idOrSlug) {
    if (hasMySQL()) {
      const rows = await query('SELECT * FROM publications WHERE slug = ? OR id = ? LIMIT 1', [idOrSlug, idOrSlug]);
      return rows.length ? pubFromMysql(rows[0]) : null;
    }
    if (hasSupabase()) {
      const { data, error } = await supabase()
        .from('publications').select('*')
        .or(`slug.eq.${idOrSlug},id.eq.${idOrSlug}`)
        .maybeSingle();
      if (error) throw error;
      return data ? normalizePub(data) : null;
    }
    const list = await fRead('publications', []);
    return list.map(normalizePub).find((p) => p.slug === idOrSlug || p.id === idOrSlug) || null;
  }

  async function savePublication(pub) {
    const now = new Date().toISOString();
    const row = {
      id: pub.id || randomUUID(),
      slug: String(pub.slug || '').trim(),
      category: pub.category || 'news',
      cover_image: pub.cover_image || null,
      cover_credit: pub.cover_credit || null,
      status: pub.status === 'published' ? 'published' : 'draft',
      author: pub.author || null,
      published_at: pub.status === 'published' ? (pub.published_at || now) : null,
      created_at: pub.created_at || now,
      updated_at: now,
      title: pub.title || {},
      excerpt: pub.excerpt || {},
      body_md: pub.body_md || {},
    };
    if (hasMySQL()) {
      await query(
        `INSERT INTO publications
           (id, slug, category, cover_image, cover_credit, status, author,
            published_at, created_at, updated_at, title, excerpt, body_md)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           slug = VALUES(slug), category = VALUES(category),
           cover_image = VALUES(cover_image), cover_credit = VALUES(cover_credit),
           status = VALUES(status), author = VALUES(author),
           published_at = VALUES(published_at), updated_at = VALUES(updated_at),
           title = VALUES(title), excerpt = VALUES(excerpt), body_md = VALUES(body_md)`,
        [
          row.id, row.slug, row.category, row.cover_image, row.cover_credit, row.status,
          row.author, row.published_at ? new Date(row.published_at) : null,
          new Date(row.created_at), new Date(row.updated_at),
          JSON.stringify(row.title), JSON.stringify(row.excerpt), JSON.stringify(row.body_md),
        ],
      );
    } else if (hasSupabase()) {
      const { error } = await supabase().from('publications').upsert(row);
      if (error) throw error;
    } else {
      const list = await fRead('publications', []);
      const i = list.findIndex((p) => p.id === row.id || p.slug === row.slug);
      if (i >= 0) { row.id = list[i].id; row.created_at = list[i].created_at; list[i] = row; }
      else list.push(row);
      await fWrite('publications', list);
    }
    return normalizePub(row);
  }

  async function deletePublication(id) {
    if (hasMySQL()) {
      await query('DELETE FROM publications WHERE id = ?', [id]);
    } else if (hasSupabase()) {
      const { error } = await supabase().from('publications').delete().eq('id', id);
      if (error) throw error;
    } else {
      const list = (await fRead('publications', [])).filter((p) => p.id !== id);
      await fWrite('publications', list);
    }
  }

  /* ================= subscribers ================= */
  async function addSubscriber(email, lang = 'en') {
    const e = String(email).trim().toLowerCase();
    if (hasMySQL()) {
      await query(
        'INSERT INTO subscribers (email, lang) VALUES (?, ?) ON DUPLICATE KEY UPDATE lang = VALUES(lang)',
        [e, lang],
      );
    } else if (hasSupabase()) {
      const { error } = await supabase()
        .from('subscribers').upsert({ email: e, lang }, { onConflict: 'email' });
      if (error) throw error;
    } else {
      const list = await fRead('subscribers', []);
      if (!list.some((s) => s.email === e)) {
        list.push({ email: e, lang, confirmed: false, created_at: new Date().toISOString() });
        await fWrite('subscribers', list);
      }
    }
    return { ok: true };
  }

  async function listSubscribers() {
    if (hasMySQL()) {
      const rows = await query('SELECT * FROM subscribers ORDER BY created_at DESC');
      return rows.map((r) => ({ ...r, confirmed: Boolean(r.confirmed), created_at: iso(r.created_at) }));
    }
    if (hasSupabase()) {
      const { data, error } = await supabase().from('subscribers').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    }
    return fRead('subscribers', []);
  }

  async function deleteSubscriber(email) {
    if (hasMySQL()) {
      await query('DELETE FROM subscribers WHERE email = ?', [String(email).toLowerCase()]);
    } else if (hasSupabase()) {
      await supabase().from('subscribers').delete().eq('email', String(email).toLowerCase());
    } else {
      const list = (await fRead('subscribers', [])).filter((s) => s.email !== String(email).toLowerCase());
      await fWrite('subscribers', list);
    }
  }

  /* ================= contact messages ================= */
  async function addContactMessage({ name, email, subject, message, lang, ip, at }) {
    const row = {
      name: name || null,
      email: String(email).toLowerCase(),
      subject: subject || null,
      message: String(message),
      lang: lang || null,
      ip: ip || null,
      status: 'new',
      created_at: at || new Date().toISOString(),
    };
    if (hasMySQL()) {
      const result = await query(
        `INSERT INTO contact_messages (name, email, subject, message, lang, ip, status, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [row.name, row.email, row.subject, row.message, row.lang, row.ip, 'new', new Date(row.created_at)],
      );
      return { id: result.insertId ?? null, ...row };
    }
    if (hasSupabase()) {
      const { data, error } = await supabase().from('contact_messages').insert(row).select().single();
      if (error) throw error;
      return data;
    }
    const list = await fRead('contacts', []);
    const withId = { ...row, id: (list.reduce((m, r) => Math.max(m, Number(r.id) || 0), 0) || 0) + 1 };
    list.push(withId);
    await fWrite('contacts', list.slice(-5000));
    return withId;
  }

  async function listContactMessages(limit = 200) {
    if (hasMySQL()) {
      const rows = await query(
        `SELECT id, name, email, subject, message, lang, status, created_at
         FROM contact_messages ORDER BY created_at DESC LIMIT ${Number(limit) || 200}`,
      );
      return rows.map((r) => ({ ...r, created_at: iso(r.created_at) }));
    }
    if (hasSupabase()) {
      const { data, error } = await supabase()
        .from('contact_messages')
        .select('id,name,email,subject,message,lang,status,created_at')
        .order('created_at', { ascending: false })
        .limit(Number(limit) || 200);
      if (error) throw error;
      return data || [];
    }
    const list = await fRead('contacts', []);
    return list
      .slice()
      .sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)))
      .slice(0, Number(limit) || 200)
      .map(({ ip, ...safe }) => safe);
  }

  async function deleteContactMessage(id) {
    if (hasMySQL()) {
      await query('DELETE FROM contact_messages WHERE id = ?', [Number(id) || 0]);
    } else if (hasSupabase()) {
      await supabase().from('contact_messages').delete().eq('id', id);
    } else {
      const list = (await fRead('contacts', [])).filter((r) => String(r.id) !== String(id));
      await fWrite('contacts', list);
    }
  }

  /* ================= settings ================= */
  async function getSettings() {
    if (hasMySQL()) {
      const rows = await query('SELECT `key`, `value` FROM app_settings');
      return Object.fromEntries(rows.map((r) => [r.key, jparse(r.value, null)]));
    }
    if (hasSupabase()) {
      const { data, error } = await supabase().from('app_settings').select('*');
      if (error) throw error;
      return Object.fromEntries((data || []).map((r) => [r.key, r.value]));
    }
    return fRead('settings', {});
  }

  async function setSettings(partial) {
    if (hasMySQL()) {
      const keys = Object.keys(partial);
      if (keys.length) {
        const sql =
          'INSERT INTO app_settings (`key`, `value`) VALUES ' +
          keys.map(() => '(?, ?)').join(', ') +
          ' ON DUPLICATE KEY UPDATE `value` = VALUES(`value`)';
        const params = keys.flatMap((k) => [k, JSON.stringify(partial[k])]);
        await query(sql, params);
      }
    } else if (hasSupabase()) {
      const rows = Object.entries(partial).map(([key, value]) => ({ key, value }));
      const { error } = await supabase().from('app_settings').upsert(rows, { onConflict: 'key' });
      if (error) throw error;
    } else {
      const cur = await fRead('settings', {});
      await fWrite('settings', { ...cur, ...partial });
    }
    return getSettings();
  }

  return {
    listUsers, getUserByEmail, getUserById, createUser, updateUserPassword, updateUserRole,
    deleteUser, touchLogin, countUsers,
    saveSession, getSession, deleteSession,
    listPublications, getPublication, savePublication, deletePublication,
    addSubscriber, listSubscribers, deleteSubscriber,
    addContactMessage, listContactMessages, deleteContactMessage,
    getSettings, setSettings,
  };
}
