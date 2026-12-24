/**
 * MySQL connection pool — the cPanel / phpMyAdmin driver.
 *
 * Active when DB_HOST + DB_USER + DB_NAME are configured (Setup Node.js App
 * environment variables). Takes priority over the Supabase driver and the
 * file/memory fallbacks. Schema: deploy/mysql-schema.sql (import via
 * phpMyAdmin).
 */
let poolPromise = null;

export function hasMySQL() {
  return Boolean(process.env.DB_HOST && process.env.DB_USER && process.env.DB_NAME);
}

async function getPool() {
  if (!poolPromise) {
    poolPromise = import('mysql2/promise').then(({ default: mysql }) =>
      mysql.createPool({
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT || 3306),
        user: process.env.DB_USER,
        password: process.env.DB_PASS || '',
        database: process.env.DB_NAME,
        waitForConnections: true,
        connectionLimit: Number(process.env.DB_POOL || 5),
        charset: 'utf8mb4',
        // store/return UTC so timestamps match the Supabase behaviour
        timezone: 'Z',
      }),
    );
  }
  return poolPromise;
}

/** Run a parameterised query; returns the row array (or OkPacket). */
export async function query(sql, params = []) {
  const pool = await getPool();
  const [rows] = await pool.query(sql, params);
  return rows;
}

/** DATETIME columns arrive as Date objects — normalise to ISO strings. */
export const iso = (v) => (v instanceof Date ? v.toISOString() : (v ?? null));

/** JSON columns may arrive as strings — normalise to a JS value. */
export function jparse(v, fallback = {}) {
  if (v == null) return fallback;
  if (typeof v === 'object') return v;
  try { return JSON.parse(v); } catch { return fallback; }
}
