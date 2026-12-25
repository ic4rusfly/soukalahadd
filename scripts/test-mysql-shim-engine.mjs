/**
 * In-memory mysql2/promise emulation — ONLY used by scripts/test-mysql-api.mjs
 * through the loader hook. Implements exactly the statements the drivers in
 * server/store.js, server/visits.js and server/adminStore.js emit, validates
 * placeholder/parameter counts on every call, stores DATETIME values as Date
 * objects and JSON columns as strings (so the iso()/jparse() mapping is
 * exercised exactly like against a real server).
 */

/* ---------- tiny SQL matcher ---------- */
const norm = (sql) => sql.replace(/\s+/g, ' ').trim();

function countPlaceholders(sql) {
  return (sql.match(/\?/g) || []).length;
}

function parseInsert(sql) {
  const m = norm(sql).match(/^INSERT INTO `?(\w+)`? \((.+?)\) VALUES (.*)$/);
  if (!m) return null;
  const cols = m[2].split(',').map((c) => c.trim().replace(/`/g, ''));
  const dup = m[3].match(/ON DUPLICATE KEY UPDATE (.+)$/);
  const assignments = dup
    ? dup[1].split(',').map((a) => {
        const [col, fn] = a.split('=').map((x) => x.trim().replace(/`/g, ''));
        const vm = fn.match(/VALUES\((\w+)\)/);
        return { col, src: vm ? vm[1] : null };
      })
    : null;
  return { table: m[1], cols, dup: Boolean(dup), assignments };
}

function fail(msg) {
  throw new Error(`[mysql-shim] ${msg}`);
}

class Engine {
  constructor() {
    this.tables = new Map();
    for (const t of ['itineraries', 'poi_suggestions', 'admin_users', 'admin_sessions', 'publications', 'subscribers', 'visits', 'app_settings', 'contact_messages']) {
      this.tables.set(t, []);
    }
    this.autoInc = 0;
  }

  t(name) {
    return this.tables.get(name) || fail(`unknown table ${name}`);
  }

  insert({ table, cols, dup, assignments }, params) {
    const rows = this.t(table);
    const row = {};
    cols.forEach((c, i) => { row[c] = params[i]; });
    for (const c of ['created_at', 'updated_at', 'published_at', 'expires_at', 'last_login_at', 'at']) {
      if (!cols.includes(c)) row[c] = c === 'published_at' ? null : new Date();
    }
    if (cols.includes('status')) row.status ??= 'draft';

    const keys = { admin_users: ['id', 'email'], admin_sessions: ['token_hash'], publications: ['id', 'slug'], subscribers: ['email'], app_settings: ['key'], itineraries: ['id'] };
    const pk = keys[table];
    let target = null;
    if (pk) {
      target = rows.find((r) => pk.some((k) => r[k] === row[k]));
      if (target) {
        if (!dup) fail(`${table}: duplicate key ${row[pk[0]]}`);
        for (const a of assignments) {
          if (a.src) target[a.col] = row[a.src];
          else target[a.col] = row[a.col];
        }
        return { affectedRows: 2, insertId: 0 };
      }
    }
    if (table === 'visits') {
      row.at = new Date();
      rows.push(row);
      return { affectedRows: 1, insertId: ++this.autoInc };
    }
    if (table === 'contact_messages' && !('id' in row)) {
      row.id = ++this.autoInc; // AUTO_INCREMENT
    }
    rows.push(row);
    return { affectedRows: 1, insertId: row.id ?? 0 };
  }

  select(sql, params) {
    const s = norm(sql);
    if (s.startsWith('SELECT COUNT(*)')) {
      const table = s.match(/FROM (\w+)/)[1];
      return [{ n: this.t(table).length }];
    }
    const table = s.match(/FROM (\w+)/)[1];
    let rows = [...this.t(table)];

    const where = s.split(' WHERE ')[1]?.split(' ORDER BY ')[0]?.replace(/ LIMIT \d+$/, '');
    if (where) {
      if (where === "status = 'published'") {
        rows = rows.filter((r) => r.status === 'published');
      } else if (where === 'slug = ? OR id = ?') {
        rows = rows.filter((r) => r.slug === params[0] || r.id === params[1]);
      } else if (where === 'at >= ?') {
        const since = params[0].getTime();
        rows = rows.filter((r) => r.at.getTime() >= since);
      } else if (where === 'id = ?' || where === 'email = ?' || where === 'token_hash = ?') {
        const col = where.split(' = ')[0];
        rows = rows.filter((r) => r[col] === params[0]);
      } else fail(`unsupported WHERE: ${where}`);
    }

    if (/ORDER BY created_at DESC/.test(s)) {
      rows.sort((a, b) => b.created_at.getTime() - a.created_at.getTime());
    }

    // honour the projection list (`SELECT a, b FROM …`) like a real server
    const proj = s.match(/^SELECT (.+?) FROM /);
    if (proj && !proj[1].startsWith('*')) {
      const cols = proj[1].split(',').map((c) => c.trim().replace(/`/g, ''));
      rows = rows.map((r) => Object.fromEntries(cols.filter((c) => c in r).map((c) => [c, r[c]])));
    }
    return rows.map((r) => ({ ...r }));
  }

  update(sql, params) {
    const m = norm(sql).match(/^UPDATE (\w+) SET (.+?) WHERE (\w+) = \?$/);
    if (!m) fail(`unsupported UPDATE: ${norm(sql)}`);
    const [, table, setPart, whereCol] = m;
    const rows = this.t(table);
    const targets = rows.filter((r) => r[whereCol] === params[params.length - 1]);
    const setCols = setPart.split(',').map((x) => x.split('=')[0].trim().replace(/`/g, ''));
    targets.forEach((r) => setCols.forEach((c, i) => { r[c] = params[i]; }));
    return { affectedRows: targets.length };
  }

  del(sql, params) {
    const m = norm(sql).match(/^DELETE FROM (\w+) WHERE (\w+) = \?$/);
    if (!m) fail(`unsupported DELETE: ${norm(sql)}`);
    const [, table, col] = m;
    const rows = this.t(table);
    const keep = rows.filter((r) => r[col] !== params[0]);
    const n = rows.length - keep.length;
    this.tables.set(table, keep);
    return { affectedRows: n };
  }
}

const engine = new Engine();

export default {
  createPool() {
    return {
      async query(sql, params = []) {
        const n = countPlaceholders(sql);
        if (n !== params.length) {
          fail(`placeholder mismatch: SQL has ${n} ? but ${params.length} params — ${norm(sql).slice(0, 90)}`);
        }
        if (sql.trim().startsWith('INSERT')) return [engine.insert(parseInsert(sql), params), []];
        if (sql.trim().startsWith('UPDATE')) return [engine.update(sql, params), []];
        if (sql.trim().startsWith('DELETE')) return [engine.del(sql, params), []];
        if (sql.trim().startsWith('SELECT')) return [engine.select(sql, params), []];
        return fail(`unsupported statement: ${norm(sql).slice(0, 90)}`);
      },
      end() {},
    };
  },
};

/** Test introspection: inspect the fake tables directly. */
export function __tables() {
  return engine.tables;
}

/** Reset between test runs. */
export function __reset() {
  for (const [t, rows] of engine.tables) engine.tables.set(t, []);
}
