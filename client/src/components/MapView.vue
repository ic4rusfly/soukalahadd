<script setup>
/**
 * Leaflet map over the bundled market data — soukmap-grade: plan polygons,
 * alleys, numbered gates, emoji POIs, search filter, click-to-pick and an
 * A→B polyline. Leaflet is imported lazily so SSR never touches it.
 */
import { ref, watch, onMounted, onBeforeUnmount, nextTick } from 'vue';
import { useI18n } from '../composables/useI18n.js';
import { getMapData } from '../lib/mapData.js';
import { emojiOf } from '~shared/categories.js';

const props = defineProps({
  route: { type: Object, default: null }, // { coords: [[lat,lon],…] }
  start: { type: Array, default: null }, // [lat, lon]
  end: { type: Array, default: null },
  filter: { type: Object, default: null }, // { q, cat }
  pick: { type: String, default: null }, // null | 'start' | 'end'
  focus: { type: Object, default: null }, // { type:'poi'|'gate', id }
  showLayers: { type: Object, default: null }, // { plan, alleys, pois, gates }
  base: { type: String, default: 'streets' }, // streets | satellite | hybrid
});

const emit = defineEmits(['pick', 'route-from', 'route-to', 'open-article']);
const { t, lang } = useI18n();

const el = ref(null);
let L = null;
let map = null;
const layers = {}; // plan, alleys, gates, pois, route, endpoints, locate
let routeLine = null;
const popupBuilders = [];

const POLY_STYLE = {
  market: { color: '#c9a86a', weight: 1.2, fillColor: '#f2e3c2', fillOpacity: 0.9 },
  building: { color: '#8d9488', weight: 1, fillColor: '#d9dcd4', fillOpacity: 0.95 },
  teal: { color: '#7fa8a2', weight: 1, fillColor: '#cfe0dc', fillOpacity: 0.9 },
  plaza: { color: '#b9b2a0', weight: 1, fillColor: '#ece7db', fillOpacity: 0.95 },
};

const { json } = getMapData();

/* Base layers — OSM streets + Google satellite/hybrid imagery. */
const BASE_LAYERS = {
  streets: {
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    maxZoom: 19,
    attribution:
      '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
  },
  satellite: {
    url: 'https://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}',
    maxZoom: 20,
    attribution: 'Imagery © <a href="https://www.google.com/maps" target="_blank" rel="noopener">Google</a>',
  },
  hybrid: {
    url: 'https://{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}',
    maxZoom: 20,
    attribution: 'Imagery © <a href="https://www.google.com/maps" target="_blank" rel="noopener">Google</a>',
  },
};
let tileLayer = null;

function applyBase(name) {
  if (!map) return;
  const cfg = BASE_LAYERS[name] || BASE_LAYERS.streets;
  if (tileLayer) {
    map.removeLayer(tileLayer);
    tileLayer = null;
  }
  tileLayer = L.tileLayer(cfg.url, {
    maxZoom: cfg.maxZoom,
    attribution: cfg.attribution,
    subdomains: name === 'streets' ? 'abc' : ['mt0', 'mt1', 'mt2', 'mt3'],
  }).addTo(map);
  tileLayer.bringToBack?.();
}

function matches(p) {
  const f = props.filter;
  if (!f) return true;
  const cat = f.cat || 'all';
  if (cat !== 'all' && p.cat !== cat && !(cat === 'gate' && p.cat === 'gate')) return false;
  const q = (f.q || '').trim().toLowerCase();
  if (!q) return true;
  const hay = [
    p.name,
    p.cat,
    t(`cat.${p.cat}`),
    p.gate ? `gate ${p.gate}` : '',
    p.tags?.operator || '',
  ]
    .join(' ')
    .toLowerCase();
  return hay.includes(q);
}

function gateData(n) {
  return json.gates.find((g) => g.n === Number(n));
}

/* ---------- popups (raw DOM, bound outside Vue) ---------- */
function popupEl(children) {
  const div = document.createElement('div');
  for (const c of children) div.append(c);
  return div;
}
function popupText(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  n.textContent = text;
  return n;
}
function actionBtn(label, fn) {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = label;
  b.addEventListener('click', (e) => {
    e.stopPropagation();
    fn();
  });
  return b;
}

function buildGatePopup(g) {
  const acts = document.createElement('div');
  acts.className = 'popup-act';
  acts.append(
    actionBtn(t('misc.routeFrom'), () => emit('route-from', [g.lat, g.lng], gateLabel(g))),
    actionBtn(t('misc.routeTo'), () => emit('route-to', [g.lat, g.lng], gateLabel(g))),
  );
  if (g.article) {
    acts.append(
      actionBtn(t('misc.read'), () => emit('open-article', g.article)),
    );
  }
  return popupEl([
    popupText('strong', '', `🚪 ${g.n} · ${g.name[lang.value] || g.name.en}`),
    popupText('p', 'meta', g.specialty[lang.value] || g.specialty.en),
    acts,
  ]);
}

function gateLabel(g) {
  return `${g.n} · ${g.name[lang.value] || g.name.en}`;
}

function buildPoiPopup(p) {
  const acts = document.createElement('div');
  acts.className = 'popup-act';
  acts.append(
    actionBtn(t('misc.routeFrom'), () => emit('route-from', [p.lat, p.lon], p.name)),
    actionBtn(t('misc.routeTo'), () => emit('route-to', [p.lat, p.lon], p.name)),
  );
  const kids = [
    popupText('strong', '', `${emojiOf(p.cat)} ${p.name}`),
    popupText('div', 'meta', `${t(`cat.${p.cat}`)}${p.gate ? ` · Gate ${p.gate}` : ''}`),
  ];
  if (p.tags?.opening_hours) kids.push(popupText('div', 'meta', `🕐 ${p.tags.opening_hours}`));
  if (p.tags?.phone) kids.push(popupText('div', 'meta', `☎ ${p.tags.phone}`));
  kids.push(acts);
  return popupEl(kids);
}

/* ---------- rendering ---------- */
function drawPlan() {
  layers.plan.clearLayers();
  for (const f of json.polygons.features) {
    const cls = f.properties?.class || 'market';
    const style = POLY_STYLE[cls] || POLY_STYLE.market;
    const rings =
      f.geometry.type === 'Polygon'
        ? [f.geometry.coordinates[0]]
        : f.geometry.coordinates.map((c) => c[0]);
    for (const ring of rings) {
      L.polygon(
        ring.map(([lon, lat]) => [lat, lon]),
        style,
      ).addTo(layers.plan);
    }
  }
}

function drawWays() {
  layers.alleys.clearLayers();
  for (const w of json.ways) {
    const street = w.t === 'street' || w.src === 'street';
    L.polyline(w.g, {
      color: street ? '#b3ab97' : '#ffffff',
      weight: street ? 5 : 3,
      opacity: street ? 0.95 : 0.9,
      lineCap: 'round',
      lineJoin: 'round',
    }).addTo(layers.alleys);
  }
}

function drawGates() {
  layers.gates.clearLayers();
  for (const g of json.gates) {
    const icon = L.divIcon({
      className: '',
      html: `<div class="gate-marker">${g.n}</div>`,
      iconSize: [34, 34],
      iconAnchor: [17, 17],
      popupAnchor: [0, -18],
    });
    const m = L.marker([g.lat, g.lng], { icon, title: gateLabel(g), riseOnHover: true });
    m.bindPopup(() => buildGatePopup(g), { closeButton: true });
    m.on('popupopen', () => popupBuilders.push(g.n));
    m.addTo(layers.gates);
    m._gateN = g.n;
  }
}

function drawPois() {
  layers.pois.clearLayers();
  for (const p of json.pois) {
    if (p.cat === 'gate') continue; // gates drawn as numbered markers
    if (!matches(p)) continue;
    const icon = L.divIcon({
      className: '',
      html: `<div class="poi-marker">${emojiOf(p.cat)}</div>`,
      iconSize: [22, 22],
      iconAnchor: [11, 11],
      popupAnchor: [0, -12],
    });
    const m = L.marker([p.lat, p.lon], { icon, title: p.name });
    m.bindPopup(() => buildPoiPopup(p));
    m.addTo(layers.pois);
    m._poiId = p.id;
  }
}

/** Named streets & places (OSM) — soukmap-style text labels with halo. */
function drawLabels() {
  layers.labels.clearLayers();
  for (const l of json.labels || []) {
    const name = lang.value === 'ar' && l.ar ? l.ar : l.name;
    const icon = L.divIcon({
      className: '',
      html: `<div class="map-label ${l.kind}">${name}</div>`,
      iconSize: [0, 0],
      iconAnchor: [0, 0],
    });
    L.marker([l.lat, l.lon], {
      icon,
      interactive: false,
      keyboard: false,
      zIndexOffset: -400,
    }).addTo(layers.labels);
  }
}

function drawRoute() {
  if (routeLine) {
    layers.route.removeLayer(routeLine);
    routeLine = null;
  }
  layers.endpoints.clearLayers();
  const r = props.route;
  if (r?.coords?.length) {
    routeLine = L.polyline(r.coords, {
      color: '#b95b3f',
      weight: 5,
      opacity: 0.95,
      lineCap: 'round',
      lineJoin: 'round',
    }).addTo(layers.route);
    // Keep the whole itinerary in view whenever it (re)appears.
    try {
      map.fitBounds(routeLine.getBounds(), { padding: [36, 36], maxZoom: 18 });
    } catch {
      /* degenerate route */
    }
  }
  if (props.start) {
    L.marker(props.start, {
      icon: L.divIcon({
        className: '',
        html: '<div class="endpoint-marker"><span>A</span></div>',
        iconSize: [32, 32],
        iconAnchor: [16, 28],
        popupAnchor: [0, -26],
      }),
      interactive: false,
    }).addTo(layers.endpoints);
  }
  if (props.end) {
    L.marker(props.end, {
      icon: L.divIcon({
        className: '',
        html: '<div class="endpoint-marker end"><span>B</span></div>',
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -14],
      }),
      interactive: false,
    }).addTo(layers.endpoints);
  }
}

function applyLayerVisibility() {
  const s = props.showLayers || { plan: true, alleys: true, pois: true, gates: true };
  toggle('plan', s.plan);
  toggle('alleys', s.alleys);
  toggle('pois', s.pois);
  toggle('gates', s.gates);
  toggle('labels', s.labels !== false);
}
function toggle(name, on) {
  if (!map || !layers[name]) return;
  if (on && !map.hasLayer(layers[name])) layers[name].addTo(map);
  if (!on && map.hasLayer(layers[name])) map.removeLayer(layers[name]);
}

/* ---------- lifecycle ---------- */
onMounted(async () => {
  const mod = await import('leaflet');
  L = mod.default || mod;
  await import('leaflet/dist/leaflet.css');
  if (!el.value) return;

  map = L.map(el.value, {
    zoomControl: false,
    attributionControl: false,
    maxZoom: 20,
    minZoom: 15,
    zoomSnap: 0.5,
  }).setView([30.4128, -9.5796], 17);

  applyBase(props.base);

  L.control.zoom({ position: 'topleft' }).addTo(map);
  L.control.scale({ imperial: false, position: 'bottomleft' }).addTo(map);

  layers.plan = L.layerGroup();
  layers.alleys = L.layerGroup();
  layers.gates = L.layerGroup();
  layers.pois = L.layerGroup();
  layers.labels = L.layerGroup();
  layers.route = L.layerGroup();
  layers.endpoints = L.layerGroup();

  drawPlan();
  drawWays();
  drawGates();
  drawPois();
  drawLabels();
  drawRoute();
  applyLayerVisibility();

  map.on('click', (e) => {
    if (props.pick) emit('pick', [e.latlng.lat, e.latlng.lng]);
  });

  // ?gate=N style focus
  await nextTick();
});

onBeforeUnmount(() => {
  if (map) {
    map.remove();
    map = null;
  }
});

/* ---------- reactive props ---------- */
watch(
  () => props.filter,
  () => {
    if (map) drawPois();
  },
  { deep: true },
);
watch(
  () => [props.route, props.start, props.end],
  () => {
    if (map) drawRoute();
  },
  { deep: true },
);
watch(
  () => props.showLayers,
  () => applyLayerVisibility(),
  { deep: true },
);
watch(
  () => props.base,
  (name) => applyBase(name),
);
watch(
  () => props.focus,
  (f) => {
    if (!map || !f) return;
    if (f.type === 'gate') {
      const g = gateData(f.id);
      if (g) {
        map.flyTo([g.lat, g.lng], 18, { duration: 0.6 });
        layers.gates.eachLayer((m) => {
          if (m._gateN === Number(f.id)) setTimeout(() => m.openPopup(), 350);
        });
      }
    } else if (f.type === 'poi') {
      const p = json.pois.find((x) => x.id === f.id);
      if (p) {
        map.flyTo([p.lat, p.lon], 18, { duration: 0.6 });
        layers.pois.eachLayer((m) => {
          if (m._poiId === f.id) setTimeout(() => m.openPopup(), 350);
        });
      }
    } else if (f.type === 'label') {
      const l = (json.labels || [])[f.id];
      if (l) map.flyTo([l.lat, l.lon], 18, { duration: 0.6 });
    }
  },
  { deep: true },
);
watch(
  () => props.pick,
  () => {
    if (map) map.getContainer().style.cursor = props.pick ? 'crosshair' : '';
  },
);
watch(lang, () => {
  if (map) drawLabels();
});

defineExpose({
  invalidateSize() {
    if (map) setTimeout(() => map.invalidateSize(), 60);
  },
  fitMarket() {
    if (map) map.fitBounds(json.bounds, { padding: [24, 24] });
  },
  flyTo(latlng, zoom = 18) {
    if (map) map.flyTo(latlng, zoom, { duration: 0.6 });
  },
  openGate(n) {
    if (!map) return;
    layers.gates.eachLayer((m) => {
      if (m._gateN === Number(n)) m.openPopup();
    });
  },
  fitRoute() {
    if (map && routeLine) {
      try {
        map.fitBounds(routeLine.getBounds(), { padding: [36, 36], maxZoom: 18 });
      } catch {
        /* ignore */
      }
    }
  },
});
</script>

<template>
  <div ref="el" class="leaflet-host" role="application" :aria-label="t('map.canvasAria')" />
</template>

<style scoped>
.leaflet-host {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: #dfe6d8;
}
</style>
