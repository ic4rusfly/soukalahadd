/**
 * Itinerary persistence layer.
 *
 * Driver priority: MySQL (cPanel, DB_* env) → Supabase (SUPABASE_* env) →
 * bounded in-memory Map (zero config). The interface is identical either way.
 * Schema for MySQL: deploy/mysql-schema.sql; for Supabase:
 * supabase/migrations/0001_init.sql.
 */
import { randomBytes } from 'node:crypto';
import { hasMySQL, query, iso, jparse } from './mysql.js';

const hasSupabase = () =>
  Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);

let supabaseClient = null;
async function getSupabase() {
  if (!supabaseClient) {
    const { createClient } = await import('@supabase/supabase-js');
    supabaseClient = createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY,
      { auth: { persistSession: false } },
    );
  }
  return supabaseClient;
}

export function createStore() {
  const memoryItineraries = new Map();

  async function saveItinerary(payload) {
    const id = randomBytes(6).toString('base64url');
    const row = {
      id,
      created_at: new Date().toISOString(),
      lang: payload.lang || 'en',
      from_lat: Number(payload.from?.[0]),
      from_lon: Number(payload.from?.[1]),
      to_lat: Number(payload.to?.[0]),
      to_lon: Number(payload.to?.[1]),
      from_label: payload.fromLabel || null,
      to_label: payload.toLabel || null,
      distance: Number(payload.distance) || null,
      duration: Number(payload.duration) || null,
      steps: Array.isArray(payload.steps) ? payload.steps : [],
    };
    if (hasMySQL()) {
      await query(
        `INSERT INTO itineraries
           (id, lang, from_lat, from_lon, to_lat, to_lon, from_label, to_label, distance, duration, steps)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [id, row.lang, row.from_lat, row.from_lon, row.to_lat, row.to_lon,
         row.from_label, row.to_label, row.distance, row.duration,
         JSON.stringify(row.steps)],
      );
      return { id };
    }
    if (hasSupabase()) {
      const sb = await getSupabase();
      const { error } = await sb.from('itineraries').insert(row);
      if (error) throw error;
      return { id };
    }
    memoryItineraries.set(id, row);
    // keep the in-memory cache bounded
    if (memoryItineraries.size > 500) {
      const first = memoryItineraries.keys().next().value;
      memoryItineraries.delete(first);
    }
    return { id };
  }

  async function getItinerary(id) {
    if (hasMySQL()) {
      const rows = await query('SELECT * FROM itineraries WHERE id = ? LIMIT 1', [id]);
      if (!rows.length) return null;
      const r = rows[0];
      return { ...r, created_at: iso(r.created_at), steps: jparse(r.steps, []) };
    }
    if (hasSupabase()) {
      const sb = await getSupabase();
      const { data, error } = await sb.from('itineraries').select('*').eq('id', id).maybeSingle();
      if (error) throw error;
      return data;
    }
    return memoryItineraries.get(id) || null;
  }

  return { saveItinerary, getItinerary };
}
