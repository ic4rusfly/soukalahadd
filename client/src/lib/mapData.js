/**
 * Map bundle loader. The router guard awaits `loadMapData()` before entering
 * the map / route pages, so both SSR and the client render synchronously from
 * the same module cache (no async-setup hydration mismatch).
 *
 * Leaflet itself is imported lazily inside MapView's onMounted — it never
 * loads during SSR.
 */
import { buildGraph } from '~shared/routing.js';

let cache = null;

export async function loadMapData() {
  if (cache) return cache;
  const mod = await import('../data/map-data.json');
  const json = mod.default || mod;
  const graph = buildGraph(json.ways);
  cache = { json, graph };
  return cache;
}

/** Sync accessor — only valid after loadMapData() has resolved. */
export function getMapData() {
  if (!cache) throw new Error('loadMapData() must run before getMapData()');
  return cache;
}

/** Ids present in the current cache (for guard checks). */
export function mapDataLoaded() {
  return cache !== null;
}
