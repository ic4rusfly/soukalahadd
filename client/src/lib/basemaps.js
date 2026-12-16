/**
 * Base map choices shared by the map, route and home pages.
 * ids map 1:1 to MapView's BASE_LAYERS (streets | satellite | hybrid).
 * Choice persists in localStorage so the whole site follows one preference.
 */
export const BASES = [
  { id: 'streets', key: 'map.baseStreets' },
  { id: 'satellite', key: 'map.baseSatellite' },
  { id: 'hybrid', key: 'map.baseHybrid' },
];

const KEY = 'souk.base';

export function loadBase() {
  try {
    const v = localStorage.getItem(KEY);
    return BASES.some((b) => b.id === v) ? v : 'streets';
  } catch {
    return 'streets';
  }
}

export function saveBase(v) {
  try {
    localStorage.setItem(KEY, v);
  } catch {
    /* private mode */
  }
}
