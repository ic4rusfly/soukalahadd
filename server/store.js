/**
 * Itinerary persistence layer.
 *
 * Default: an in-memory Map (works everywhere, zero config — the current
 * deploy). When SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY are configured,
 * persistence switches to a Supabase table (schema in
 * supabase/migrations/0001_init.sql). The interface is identical either way.
 */
import { randomBytes } from 'node:crypto';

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
