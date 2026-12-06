/**
 * Assembles data/raw/* + data/*.json into client/src/data/map-data.json
 * consumed by both the Express API and the Vue app.
 *
 * Run: npm run build:map
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => JSON.parse(readFileSync(join(root, p), 'utf8'));

const paths = read('data/raw/paths-interior.json');
const streets = read('data/raw/streets.json');
const pois = read('data/raw/pois.json');
const namedExtra = read('data/raw/named-extra.json');
const placementsWays = read('data/raw/placements-ways.json');
const streetLabels = read('data/raw/street-labels.json');
const soukmapCapture = read('data/raw/soukmap-capture.json');
const gates = read('data/gates.json');
const polygons = read('data/souk_polygons.geojson');

/* ---------- POI → soukmap-style category mapping ---------- */
const CATEGORY = {
  // food & produce
  greengrocer: 'fruits', food: 'fruits', confectionery: 'sweets',
  spices: 'spices', butcher: 'meat', fish: 'fish', honey: 'honey',
  // crafts & goods
  clothes: 'clothes', shoes: 'shoes', bag: 'leather', jewelry: 'jewelry',
  furniture: 'furniture', interior_decoration: 'crafts', carpet: 'carpets',
  crafts: 'crafts', pottery: 'pottery', hardware: 'household',
  // services
  atm: 'atm', bureau_de_change: 'money', bank: 'money', post_office: 'post',
  pharmacy: 'health', optician: 'health', doctor: 'health',
  restaurant: 'eatery', cafe: 'eatery', bar: 'eatery', fast_food: 'eatery',
  toilets: 'toilets', fountain: 'water', taxi: 'taxi', marketplace: 'market',
  // shops
  books: 'books', music: 'music', mobile_phone: 'electronics', photo_studio: 'services',
  perfumery: 'perfumery', cosmetics: 'perfumery', chemist: 'household',
  baby_goods: 'clothes', second_hand: 'clothes', variety_store: 'household',
  household: 'household', electronics: 'electronics', toys: 'toilets',
  community_centre: 'services', museum: 'services', hotel: 'services',
  // area features (ways) + crafts
  parking: 'parking', place_of_worship: 'mosque', key_cutter: 'services',
  handicraft: 'crafts', green: 'fruits',
};

function catOf(tags, name = '') {
  const v = tags.shop || tags.amenity || tags.tourism || tags.craft || tags.office;
  if (v === 'marketplace') {
    // Market halls — split by their OSM names (Fruits & Vegetables / Spices and Olives)
    if (tags.fish === 'yes') return 'fish';
    const hay = `${name} ${tags['name:en'] || ''}`.toLowerCase();
    if (/spice|olive/.test(hay)) return 'spices';
    return 'fruits';
  }
  if (v) return CATEGORY[v] || null;
  if (tags.highway === 'bus_stop' || tags.public_transport === 'platform') return 'transport';
  return null;
}

const INTERIOR_BBOX = { minLat: 30.4108, maxLat: 30.4147, minLon: -9.5825, maxLon: -9.5774 };

function insideSouk(p) {
  return p.lat >= INTERIOR_BBOX.minLat && p.lat <= INTERIOR_BBOX.maxLat &&
         p.lon >= INTERIOR_BBOX.minLon && p.lon <= INTERIOR_BBOX.maxLon;
}

const seen = new Set();
const outPois = [];
for (const list of [pois.shops, pois.amenities, namedExtra.nodes, placementsWays.elements]) {
  for (const el of list) {
    const cat = catOf(el.tags || {}, el.tags?.name || el.tags?.['name:en'] || '');
    if (!cat) continue;
    const id = `${el.type}/${el.id}`;
    if (seen.has(id)) continue;
    seen.add(id);
    outPois.push({
      id,
      cat,
      lat: el.lat,
      lon: el.lon,
      name: el.tags.name || el.tags['name:en'] || el.tags['name:fr'] || null,
      inside: insideSouk(el),
      tags: {
        opening_hours: el.tags.opening_hours || null,
        phone: el.tags.phone || el.tags.mobile || null,
        operator: el.tags.operator || null,
      },
    });
  }
}

/* ---------- Gate markers as routing anchors ---------- */
const gatePois = gates.gates.map((g) => ({
  id: `gate/${g.n}`,
  cat: 'gate',
  gate: g.n,
  lat: g.lat,
  lon: g.lng,
  name: g.name.en,
  inside: true,
  tags: {},
}));

/* ---------- Assemble ---------- */
const ways = [
  ...paths.ways.map((w) => ({ ...w, src: 'path' })),
  ...streets.ways.map((w) => ({ ...w, src: 'street' })),
];

const data = {
  _meta: {
    built: new Date().toISOString(),
    osmTimestamp: '2026-12-06T04:59:47Z',
    attribution: '© OpenStreetMap contributors (ODDbL)',
    polygonCount: polygons.features.length,
    wayCount: ways.length,
    poiCount: outPois.length + gatePois.length,
  },
  center: [30.4128, -9.5796],
  zoom: 17,
  bounds: [[30.4108, -9.5825], [30.4147, -9.5774]],
  ways,
  pois: [...gatePois, ...outPois],
  labels: [
    ...streetLabels.labels,
    // soukmap.com interior names (factual place names captured from the
    // public page; positions approximated on the OSM plan — see the
    // capture file's _note)
    ...soukmapCapture.alleys.map((a) => ({ name: a.name, kind: 'alley', lat: a.lat, lon: a.lon })),
    ...soukmapCapture.squares.map((s) => ({ name: s.name, kind: 'square', lat: s.lat, lon: s.lon })),
  ],
  gates: gates.gates,
  products: read('data/products.json'),
  polygons,
};

const outDir = join(root, 'client/src/data');
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'map-data.json'), JSON.stringify(data));
// Gates only — small static import for header/home/nav chips (avoids pulling
// the full 130 KB bundle into pages that don't render a map).
writeFileSync(join(outDir, 'gates.json'), JSON.stringify(data.gates, null, 1));
// Products only — FindsPage imports this instead of the full bundle.
writeFileSync(join(outDir, 'products.json'), JSON.stringify(read('data/products.json'), null, 1));

// Server-side copy (Express reads the same file via import)
mkdirSync(join(root, 'server/data'), { recursive: true });
writeFileSync(join(root, 'server/data/map-data.json'), JSON.stringify(data));

console.log(`map-data: ${ways.length} ways, ${data.pois.length} pois, ${data.labels.length} labels, ${polygons.features.length} polygons → client/src/data/map-data.json + server/data/map-data.json`);
