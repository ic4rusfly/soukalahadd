/**
 * Admin data-access layer.
 *
 * With SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY: everything lives in the
 * Supabase tables (see supabase/migrations/0002_admin.sql).
 * Without them: a JSON file store under server/data/admin/ (gitignored) so
 * the admin panel works in local/dev out of the box. Same interface either way.
 */
import { randomUUID } from 'node:crypto';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';
import { hashPassword } from './passwords.js';

const here = dirname(fileURLToPath(import.meta.url));
const fileDir = join(here, 'data', 'admin');
const FILES = {
  users: join(fileDir, 'users.json'),
  sessions: join(fileDir, 'sessions.json'),
  publications: join(fileDir, 'publications.json'),
  subscribers: join(fileDir, 'subscribers.json'),
  settings: join(fileDir, 'settings.json'),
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
    if (hasSupabase()) {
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
    if (hasSupabase()) {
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
    if (hasSupabase()) {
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
    if (hasSupabase()) {
      const { error } = await supabase().from('admin_users').delete().eq('id', id);
      if (error) throw error;
    } else {
      const users = (await fRead('users', [])).filter((u) => u.id !== id);
      await fWrite('users', users);
    }
  }

  async function touchLogin(id) {
    const at = new Date().toISOString();
    if (hasSupabase()) {
      await supabase().from('admin_users').update({ last_login_at: at }).eq('id', id);
    } else {
      const users = await fRead('users', []);
      const u = users.find((x) => x.id === id);
      if (u) { u.last_login_at = at; await fWrite('users', users); }
    }
  }

  async function countUsers() {
    return (await listUsers()).length;
  }

  /* ================= sessions ================= */
  async function saveSession({ tokenHash, userId, expiresAt }) {
    const row = { token_hash: tokenHash, user_id: userId, expires_at: expiresAt, created_at: new Date().toISOString() };
    if (hasSupabase()) {
      const { error } = await supabase().from('admin_sessions').insert(row);
      if (error) throw error;
    } else {
      const list = await fRead('sessions', []);
      list.push(row);
      await fWrite('sessions', list.slice(-2000));
    }
  }

  async function getSession(tokenHash) {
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
    if (hasSupabase()) {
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

  async function listPublications({ includeDrafts = false } = {}) {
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
    if (hasSupabase()) {
      const q = supabase().from('publications').select('*');
      const { data, error } = await (idOrSlug.includes('-')
        ? await q.or(`slug.eq.${idOrSlug},id.eq.${idOrSlug}`)
        : await q.eq('slug', idOrSlug)).maybeSingle();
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
    if (hasSupabase()) {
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
    if (hasSupabase()) {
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
    if (hasSupabase()) {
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
    if (hasSupabase()) {
      const { data, error } = await supabase().from('subscribers').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    }
    return fRead('subscribers', []);
  }

  async function deleteSubscriber(email) {
    if (hasSupabase()) {
      await supabase().from('subscribers').delete().eq('email', String(email).toLowerCase());
    } else {
      const list = (await fRead('subscribers', [])).filter((s) => s.email !== String(email).toLowerCase());
      await fWrite('subscribers', list);
    }
  }

  /* ================= settings ================= */
  async function getSettings() {
    if (hasSupabase()) {
      const { data, error } = await supabase().from('settings').select('*');
      if (error) throw error;
      return Object.fromEntries((data || []).map((r) => [r.key, r.value]));
    }
    return fRead('settings', {});
  }

  async function setSettings(partial) {
    if (hasSupabase()) {
      const rows = Object.entries(partial).map(([key, value]) => ({ key, value }));
      const { error } = await supabase().from('settings').upsert(rows, { onConflict: 'key' });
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
    getSettings, setSettings,
  };
}
