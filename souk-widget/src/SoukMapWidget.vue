<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import L from 'leaflet';
import data from './data/souk-data.json';
import { detectLang, tr, UI, zoneCount, strengthLabel, serviceLabel } from './i18n';

const lang = ref(detectLang());
const dir = computed(() => (lang.value === 'ar' ? 'rtl' : 'ltr'));
const t = (key) => UI[key]?.[lang.value] ?? UI[key]?.en ?? key;
const T = (obj) => tr(obj, lang.value);

const rank = { mostly: 4, many: 3, some: 2, rare: 1 };
const zoneById = Object.fromEntries(data.zones.map((z) => [z.id, z]));
const categoryBySlug = Object.fromEntries(data.categories.map((c) => [c.slug, c]));
const gateBySlug = Object.fromEntries(data.gates.map((g) => [g.slug, g]));
const familyById = Object.fromEntries(data.families.map((f) => [f.id, f]));

// Categories per zone (highest strength wins per category).
function categoriesForZone(zoneId) {
  const best = new Map();
  for (const ca of data.categoryAreas) {
    if (ca.areaSlug !== zoneId) continue;
    const cur = best.get(ca.categorySlug);
    if (!cur || rank[ca.strength] > rank[cur]) best.set(ca.categorySlug, ca.strength);
  }
  return [...best.entries()]
    .map(([slug, strength]) => ({ slug, strength, category: categoryBySlug[slug] }))
    .filter((x) => x.category)
    .sort((a, b) => rank[b.strength] - rank[a.strength]);
}
const zoneCategories = Object.fromEntries(data.zones.map((z) => [z.id, categoriesForZone(z.id)]));
const zoneIcon = (zone) => zoneCategories[zone.id]?.[0]?.category.emoji ?? '🛍️';

const categoryStrengthMaps = {};
for (const c of data.categories) categoryStrengthMaps[c.slug] = new Map();
for (const ca of data.categoryAreas) {
  const m = categoryStrengthMaps[ca.categorySlug];
  if (!m) continue;
  const cur = m.get(ca.areaSlug);
  if (!cur || rank[ca.strength] > rank[cur]) m.set(ca.areaSlug, ca.strength);
}
const zoneCountFor = (slug) => categoryStrengthMaps[slug]?.size ?? 0;

const groupedCategories = data.families
  .map((family) => ({ family, items: data.categories.filter((c) => c.family === family.id) }))
  .filter((g) => g.items.length);
{
  const known = new Set(groupedCategories.flatMap((g) => g.items.map((c) => c.slug)));
  const rest = data.categories.filter((c) => !known.has(c.slug));
  if (rest.length) {
    groupedCategories.push({
      family: { id: 'other', name: { en: 'Other', fr: 'Autres', ar: 'أخرى' }, color: '#8a8f99' },
      items: rest,
    });
  }
}

const railServices = data.services.filter((s) => ['toilets', 'atm', 'exchange', 'mosque'].includes(s.type));

// ---------------- UI state ----------------
const mapEl = ref(null);
const searchInput = ref(null);
const panel = ref(false);
const panelTab = ref('categories');
const query = ref('');
const keyOpen = ref(false);
const notice = ref('');
const locating = ref(false);
const selectedCategory = ref(null);
const selectedGate = ref(null);
const selectedZone = ref(null);
const selectedService = ref(null);

let noticeTimer = null;
const categoryStrengths = computed(() => (selectedCategory.value ? categoryStrengthMaps[selectedCategory.value.slug] : new Map()));

const norm = (s) =>
  String(s ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f\u064B-\u065F\u0670]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .toLocaleLowerCase()
    .trim();

const matchedCategories = computed(() => {
  const q = norm(query.value);
  if (!q) return [];
  return data.categories.filter((c) => {
    const fam = familyById[c.family];
    return [c.slug, ...Object.values(c.name), ...(fam ? Object.values(fam.name) : [])].some((v) => norm(v).includes(q));
  });
});

const matchedGates = computed(() => {
  const q = norm(query.value);
  if (!q) return [];
  return data.gates.filter((g) => [g.mark, g.slug, ...Object.values(g.name), ...(g.aliases || [])].some((v) => norm(v).includes(q)));
});

function openPanel(tab = 'categories') {
  panelTab.value = tab;
  query.value = '';
  panel.value = true;
  keyOpen.value = false;
  nextTick(() => searchInput.value?.focus());
}

function closePanel() {
  panel.value = false;
}

function clearDetail() {
  selectedGate.value = null;
  selectedZone.value = null;
  selectedService.value = null;
}

function selectCategory(cat) {
  selectedCategory.value = cat;
  clearDetail();
  panel.value = false;
  query.value = '';
}

function clearCategory() {
  selectedCategory.value = null;
}

function selectGate(g) {
  selectedGate.value = g;
  selectedZone.value = null;
  selectedService.value = null;
}

function selectZone(z) {
  selectedZone.value = z;
  selectedGate.value = null;
  selectedService.value = null;
}

function selectService(s) {
  selectedService.value = s;
  selectedGate.value = null;
  selectedZone.value = null;
}

function showNotice(msg) {
  notice.value = msg;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => {
    notice.value = '';
  }, 7000);
}

function gateShort(g) {
  return T(g.name).replace(/^Bab |^باب /, '');
}

const GENERIC_SERVICES = new Set(['toilets', 'atm', 'mosque', 'admin', 'cereals', 'plan', 'pharmacy']);
function serviceDisplayName(s) {
  return GENERIC_SERVICES.has(s.type) ? serviceLabel(s.type, lang.value) : s.name || serviceLabel(s.type, lang.value);
}

// ---------------- geometry helpers ----------------
function distanceM(a, b) {
  const R = 6371000;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(b[0] - a[0]);
  const dLon = toRad(b[1] - a[1]);
  const s = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a[0])) * Math.cos(toRad(b[0])) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}
function nearestGates(at, n = 3) {
  return data.gates
    .map((g) => ({ ...g, dist: distanceM(at, g.coordinates) }))
    .sort((a, b) => a.dist - b.dist)
    .slice(0, n);
}
function nearestZones(at, n = 2) {
  return data.zones
    .map((zone) => ({ zone, dist: distanceM(at, zone.label) }))
    .sort((a, b) => a.dist - b.dist)
    .slice(0, n);
}
function formatDist(m) {
  return m >= 1000 ? `${(m / 1000).toFixed(1)} km` : `${Math.round(m)} m`;
}
function directionsUrl(at) {
  return `https://www.google.com/maps/dir/?api=1&destination=${at[0]},${at[1]}&travelmode=walking`;
}

const detail = computed(() => {
  if (selectedGate.value) {
    const g = selectedGate.value;
    return {
      kind: 'gate',
      item: g,
      kicker: `${t('gate')} ${g.mark}`,
      title: T(g.name),
      sub: null,
      at: g.coordinates,
      zones: nearestZones(g.coordinates, 2),
      categories: [],
      gates: [],
    };
  }
  if (selectedZone.value) {
    const z = selectedZone.value;
    return {
      kind: 'zone',
      item: z,
      kicker: t('zone'),
      title: T(z.name),
      sub: null,
      at: z.label,
      zones: [],
      categories: zoneCategories[z.id] || [],
      gates: nearestGates(z.label, 3),
    };
  }
  if (selectedService.value) {
    const s = selectedService.value;
    return {
      kind: 'service',
      item: s,
      kicker: serviceLabel(s.type, lang.value),
      title: serviceDisplayName(s),
      sub: null,
      at: s.at,
      zones: nearestZones(s.at, 2),
      categories: [],
      gates: nearestGates(s.at, 2),
    };
  }
  return null;
});

// ---------------- Leaflet map ----------------
let map = null;
let resizeObs = null;
let userMarker = null;
const zoneLayers = [];
const blockLayers = [];
const gateMarkers = new Map();
const zoneMarkers = new Map();
const serviceMarkers = new Map();

function escapeHtml(v) {
  return String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function makeGateIcon(g) {
  const sel = selectedGate.value?.slug === g.slug;
  return L.divIcon({
    className: 'souk-marker gate-marker',
    html: `<span class="gate-pin${sel ? ' selected' : ''}">${escapeHtml(g.mark)}</span>`,
    iconSize: [26, 28],
    iconAnchor: [13, 14],
  });
}

function makeZoneIcon(z) {
  const sel = selectedZone.value?.id === z.id;
  const html =
    `<span class="zone-chip${sel ? ' selected' : ''}" style="--chip-color:${z.chipColor}">` +
    `<span class="zone-letter">${escapeHtml(z.letter || '•')}</span>` +
    `<span class="zone-trade"><span aria-hidden="true">${zoneIcon(z)}</span><span>${escapeHtml(T(z.short || z.name))}</span></span>` +
    `</span>`;
  return L.divIcon({ className: 'souk-marker zone-marker', html, iconSize: [0, 0], iconAnchor: [0, 0] });
}

function makeServiceIcon(s) {
  const sel = selectedService.value?.id === s.id;
  return L.divIcon({
    className: 'souk-marker service-marker',
    html: `<span class="service-pin${sel ? ' selected' : ''}">${s.icon}</span>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
}

function addMarker(marker, label) {
  marker.on('add', () => {
    const el = marker.getElement();
    if (el) el.setAttribute('aria-label', label);
  });
  marker.addTo(map);
  const el = marker.getElement();
  if (el) el.setAttribute('aria-label', label);
  return marker;
}

function updateMarkers() {
  for (const [slug, marker] of gateMarkers) {
    const g = gateBySlug[slug];
    const label = `${t('gate')} ${g.mark}: ${T(g.name)}`;
    marker.setIcon(makeGateIcon(g));
    marker.options.title = label;
    const el = marker.getElement();
    if (el) el.setAttribute('aria-label', label);
  }
  for (const [id, marker] of zoneMarkers) {
    const z = zoneById[id];
    const label = T(z.name);
    marker.setIcon(makeZoneIcon(z));
    marker.options.title = label;
    const el = marker.getElement();
    if (el) el.setAttribute('aria-label', label);
  }
  for (const [id, marker] of serviceMarkers) {
    const s = data.services.find((x) => x.id === id);
    if (!s) continue;
    const label = serviceDisplayName(s);
    marker.setIcon(makeServiceIcon(s));
    marker.options.title = label;
    const el = marker.getElement();
    if (el) el.setAttribute('aria-label', label);
  }
}

function zoneStyle(z) {
  if (selectedZone.value?.id === z.id) {
    return { fillColor: z.chipColor, fillOpacity: 0.32, color: 'transparent', weight: 0, stroke: false };
  }
  if (selectedCategory.value) {
    const s = categoryStrengths.value.get(z.id);
    if (s) return { fillColor: data.strengths.colors[s], fillOpacity: 0.5, color: 'transparent', weight: 0, stroke: false };
    return { fillColor: z.color, fillOpacity: 0.02, color: 'transparent', weight: 0, stroke: false };
  }
  return { fillColor: z.color, fillOpacity: 0.07, color: 'transparent', weight: 0, stroke: false };
}

function refreshMapStyle() {
  if (!map) return;
  for (const { zoneId, layer } of zoneLayers) layer.setStyle(zoneStyle(zoneById[zoneId]));
  const cat = selectedCategory.value;
  const strengths = categoryStrengths.value;
  for (const b of blockLayers) {
    let op = b.base;
    if (cat && b.sector) op = strengths.has(b.sector) ? 0.98 : 0.16;
    b.layer.setStyle({ fillOpacity: op });
  }
  updateMarkers();
}

function fitHome() {
  if (!map) return;
  map.fitBounds(L.latLngBounds(data.floorPlan.boundary), { padding: [16, 16], animate: false });
  map.setZoom(map.getZoom() - 0.25, { animate: false });
}

function initMap() {
  map = L.map(mapEl.value, {
    zoomControl: false,
    attributionControl: false,
    preferCanvas: true,
    minZoom: 15,
    maxZoom: 19,
    zoomSnap: 0.25,
    zoomDelta: 0.5,
    wheelPxPerZoomLevel: 110,
  });

  // Outer streets and buildings.
  for (const b of data.base.buildings) {
    L.polygon(b.ring, { interactive: false, fillColor: '#ede7da', fillOpacity: 1, color: '#dfd6c5', weight: 0.9 }).addTo(map);
  }
  const roadW = (h) =>
    /trunk|primary|secondary|tertiary/.test(h) ? 11 : /residential|unclassified|living_street|pedestrian/.test(h) ? 5.5 : h === 'service' ? 4 : 2.6;
  for (const r of data.base.roads) {
    L.polyline(r.line, {
      interactive: false,
      color: '#dfd7c7',
      weight: roadW(r.highway) + 2,
      opacity: 0.9,
      lineCap: 'round',
      lineJoin: 'round',
    }).addTo(map);
  }
  for (const r of data.base.roads) {
    const narrow = r.highway === 'footway' || r.highway === 'path' || r.highway === 'steps';
    L.polyline(r.line, {
      interactive: false,
      color: narrow ? '#f7f3ea' : '#fcfbf7',
      weight: roadW(r.highway),
      opacity: 1,
      lineCap: 'round',
      lineJoin: 'round',
    }).addTo(map);
  }

  // West yard.
  if (data.guide.yard?.length) {
    L.polygon(data.guide.yard, { interactive: false, fillColor: '#ebe4d3', fillOpacity: 1, color: '#b4a487', weight: 1 }).addTo(map);
  }
  for (const line of data.guide.yardWall || []) {
    L.polyline(line, { interactive: false, color: '#b4a487', weight: 1 }).addTo(map);
  }

  // Stalls and halls, coloured by trade.
  for (const b of data.floorPlan.blocks) {
    const op = b.kind === 'stalls' ? 0.96 : b.kind === 'canopy' ? 0.85 : 0.95;
    const layer = L.polygon(b.ring, {
      interactive: false,
      fillColor: b.color,
      fillOpacity: op,
      color: b.kind === 'stalls' ? '#f4eee1' : '#d9d0bd',
      weight: b.kind === 'stalls' ? 0.55 : 0.8,
    }).addTo(map);
    if (b.kind === 'stalls') blockLayers.push({ layer, sector: b.sector, base: op });
  }

  // Aisles inside the market.
  for (const a of data.floorPlan.aisles) {
    L.polyline(a.line, {
      interactive: false,
      color: '#f7f2e7',
      weight: a.covered ? 2.2 : 2.6,
      opacity: 0.95,
      lineCap: 'round',
      lineJoin: 'round',
    }).addTo(map);
  }
  for (const a of data.guide.namedAisles || []) {
    L.polyline(a.line, { interactive: false, color: '#f3ecde', weight: 4.2, opacity: 0.95, lineCap: 'round', lineJoin: 'round' }).addTo(map);
  }

  // Market outline.
  L.polygon(data.floorPlan.boundary, { interactive: false, fill: false, color: '#a99a80', weight: 1.3, opacity: 0.9 }).addTo(map);

  // Soft zone overlays.
  for (const z of data.zones) {
    for (const ring of z.rings) {
      const layer = L.polygon(ring, { interactive: false, ...zoneStyle(z) }).addTo(map);
      zoneLayers.push({ zoneId: z.id, layer });
    }
  }

  // Markers: gates, zone chips, services.
  for (const g of data.gates) {
    const label = `${t('gate')} ${g.mark}: ${T(g.name)}`;
    const marker = addMarker(
      L.marker(g.coordinates, { icon: makeGateIcon(g), keyboard: true, title: label, zIndexOffset: 400, riseOnHover: true }),
      label
    );
    marker.on('click', () => selectGate(g));
    gateMarkers.set(g.slug, marker);
  }
  for (const z of data.zones) {
    const label = T(z.name);
    const marker = addMarker(
      L.marker(z.label, { icon: makeZoneIcon(z), keyboard: true, title: label, zIndexOffset: 300, riseOnHover: true }),
      label
    );
    marker.on('click', () => selectZone(z));
    zoneMarkers.set(z.id, marker);
  }
  for (const s of data.services) {
    const label = serviceDisplayName(s);
    const marker = addMarker(
      L.marker(s.at, { icon: makeServiceIcon(s), keyboard: true, title: label, zIndexOffset: 200, riseOnHover: true }),
      label
    );
    marker.on('click', () => selectService(s));
    serviceMarkers.set(s.id, marker);
  }

  L.control.scale({ position: 'bottomright', imperial: false, maxWidth: 90 }).addTo(map);
  map.on('click', () => clearDetail());

  fitHome();
  refreshMapStyle();

  resizeObs = new ResizeObserver(() => map?.invalidateSize());
  resizeObs.observe(mapEl.value);
}

function zoomIn() {
  map?.zoomIn(0.5);
}
function zoomOut() {
  map?.zoomOut(0.5);
}
function resetView() {
  fitHome();
  clearDetail();
}

function locate() {
  if (!('geolocation' in navigator)) {
    showNotice(t('locateOff'));
    return;
  }
  locating.value = true;
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      locating.value = false;
      const at = [pos.coords.latitude, pos.coords.longitude];
      if (distanceM(at, data.meta.center) > 2500) {
        showNotice(t('locateFar'));
        return;
      }
      userMarker?.remove();
      userMarker = L.marker(at, {
        icon: L.divIcon({ className: 'souk-marker', html: '<span class="here-dot"></span>', iconSize: [0, 0], iconAnchor: [0, 0] }),
        interactive: false,
        zIndexOffset: 600,
      }).addTo(map);
      map.setView(at, Math.max(map.getZoom(), 17.5), { animate: true });
    },
    (err) => {
      locating.value = false;
      showNotice(err && err.code === 1 ? t('locateOff') : t('locateError'));
    },
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 }
  );
}

function onKeydown(e) {
  if (e.key !== 'Escape') return;
  if (panel.value) {
    panel.value = false;
    return;
  }
  if (keyOpen.value) {
    keyOpen.value = false;
    return;
  }
  if (detail.value) {
    clearDetail();
    return;
  }
  if (selectedCategory.value) selectedCategory.value = null;
}

watch([selectedGate, selectedZone, selectedService, selectedCategory], () => {
  refreshMapStyle();
});

onMounted(() => {
  initMap();
  window.addEventListener('keydown', onKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown);
  clearTimeout(noticeTimer);
  resizeObs?.disconnect();
  map?.remove();
  map = null;
});
</script>

<template>
  <div class="souk-widget" :dir="dir" :lang="lang">
    <div ref="mapEl" class="souk-map" role="application" aria-label="Map of Souk El Had, Agadir"></div>

    <button v-if="!panel" type="button" class="search-launch" @click="openPanel('categories')">
      <strong>{{ t('searchPrompt') }}</strong>
      <small>{{ t('subtitle') }}</small>
    </button>

    <aside v-if="panel" class="panel" role="dialog" :aria-label="panelTab === 'categories' ? t('categories') : t('gates')">
      <header class="panel-head">
        <h2>{{ panelTab === 'categories' ? t('categories') : t('gates') }}</h2>
        <button type="button" class="icon-btn" :aria-label="t('close')" @click="closePanel">×</button>
      </header>
      <label class="panel-search">
        <span class="sr-only">{{ t('searchLabel') }}</span>
        <input ref="searchInput" v-model="query" type="search" :placeholder="t('searchPlaceholder')" autocomplete="off" />
      </label>
      <div v-if="!query" class="tabs" role="tablist">
        <button type="button" role="tab" :aria-selected="panelTab === 'categories'" :class="{ active: panelTab === 'categories' }" @click="panelTab = 'categories'">
          {{ t('categories') }}
        </button>
        <button type="button" role="tab" :aria-selected="panelTab === 'gates'" :class="{ active: panelTab === 'gates' }" @click="panelTab = 'gates'">
          {{ t('gates') }}
        </button>
      </div>
      <div class="panel-body">
        <template v-if="query">
          <template v-if="matchedCategories.length">
            <p class="group-title">{{ t('categories') }}</p>
            <div class="cat-list">
              <button v-for="c in matchedCategories" :key="c.slug" type="button" class="cat-row" @click="selectCategory(c)">
                <span class="cat-emoji" :style="{ '--cat-color': c.color }" aria-hidden="true">{{ c.emoji }}</span>
                <span class="cat-name">{{ T(c.name) }}</span>
                <small>{{ zoneCount(lang, zoneCountFor(c.slug)) }}</small>
              </button>
            </div>
          </template>
          <template v-if="matchedGates.length">
            <p class="group-title">{{ t('gates') }}</p>
            <div class="gate-grid">
              <button v-for="g in matchedGates" :key="g.slug" type="button" class="gate-row" @click="selectGate(g)">
                <span class="gate-pin">{{ g.mark }}</span>
                <small>{{ gateShort(g) }}</small>
              </button>
            </div>
          </template>
          <p v-if="!matchedCategories.length && !matchedGates.length" class="empty">{{ t('noResults') }}</p>
        </template>
        <template v-else-if="panelTab === 'categories'">
          <template v-for="group in groupedCategories" :key="group.family.id">
            <p class="group-title">{{ T(group.family.name) }}</p>
            <div class="cat-list">
              <button v-for="c in group.items" :key="c.slug" type="button" class="cat-row" @click="selectCategory(c)">
                <span class="cat-emoji" :style="{ '--cat-color': c.color }" aria-hidden="true">{{ c.emoji }}</span>
                <span class="cat-name">{{ T(c.name) }}</span>
                <small>{{ zoneCount(lang, zoneCountFor(c.slug)) }}</small>
              </button>
            </div>
          </template>
        </template>
        <template v-else>
          <div class="gate-grid">
            <button v-for="g in data.gates" :key="g.slug" type="button" class="gate-row" @click="selectGate(g)">
              <span class="gate-pin">{{ g.mark }}</span>
              <small>{{ gateShort(g) }}</small>
            </button>
          </div>
        </template>
      </div>
    </aside>

    <div class="map-controls">
      <button type="button" class="ctl" :disabled="locating" @click="locate">{{ locating ? t('locating') : t('locate') }}</button>
      <button type="button" class="ctl" :aria-pressed="keyOpen" @click="keyOpen = !keyOpen">{{ t('mapKey') }}</button>
      <div class="zoom-box" role="group" :aria-label="t('zoomControls')">
        <button type="button" :aria-label="t('zoomIn')" @click="zoomIn">+</button>
        <button type="button" :aria-label="t('zoomOut')" @click="zoomOut">−</button>
        <button type="button" :aria-label="t('resetMap')" @click="resetView">↺</button>
      </div>
      <div class="north" aria-hidden="true">↑ N</div>
    </div>

    <aside v-if="keyOpen" class="map-key" :aria-label="t('keyTitle')">
      <header>
        <h3>{{ t('keyTitle') }}</h3>
        <button type="button" class="icon-btn" :aria-label="t('close')" @click="keyOpen = false">×</button>
      </header>
      <ul>
        <li v-for="u in data.uses" :key="u.id">
          <span class="key-swatch" :style="{ background: u.color }"></span>
          <span>{{ T(u.name) }}</span>
        </li>
      </ul>
    </aside>

    <div v-if="notice" class="notice" role="status">
      <p>{{ notice }}</p>
      <button type="button" class="icon-btn" :aria-label="t('close')" @click="notice = ''">×</button>
    </div>

    <section v-if="detail" class="detail" :aria-label="detail.title">
      <div class="detail-head">
        <div class="detail-main">
          <span class="detail-kicker">{{ detail.kicker }}</span>
          <h3>{{ detail.title }}</h3>
          <p v-if="detail.sub" class="detail-sub">{{ detail.sub }}</p>
        </div>
        <button type="button" class="icon-btn" :aria-label="t('close')" @click="clearDetail">×</button>
      </div>

      <template v-if="detail.kind === 'zone' && detail.categories.length">
        <p class="detail-section-title">{{ t('categoriesInZone') }}</p>
        <div class="detail-cats">
          <button
            v-for="c in detail.categories"
            :key="c.slug"
            type="button"
            class="detail-cat"
            :title="T(c.category.name)"
            @click="selectCategory(c.category)"
          >
            <span class="cat-emoji" :style="{ '--cat-color': c.category.color }" aria-hidden="true">{{ c.category.emoji }}</span>
            <span>{{ T(c.category.name) }}</span>
            <small>{{ strengthLabel(data.strengths, c.strength, lang) }}</small>
          </button>
        </div>
      </template>

      <template v-if="detail.kind === 'gate' && detail.zones.length">
        <p class="detail-section-title">{{ t('nearestZones') }}</p>
        <div class="detail-gates">
          <button v-for="x in detail.zones" :key="x.zone.id" type="button" class="detail-gate" @click="selectZone(x.zone)">
            <span class="zone-letter chip-small" :style="{ '--chip-color': x.zone.chipColor }">{{ x.zone.letter }}</span>
            <span>{{ T(x.zone.short || x.zone.name) }}</span>
          </button>
        </div>
      </template>

      <template v-if="(detail.kind === 'zone' || detail.kind === 'service') && detail.gates.length">
        <p class="detail-section-title">{{ t('nearestGates') }}</p>
        <div class="detail-gates">
          <button v-for="g in detail.gates" :key="g.slug" type="button" class="detail-gate" @click="selectGate(g)">
            <span class="gate-pin small">{{ g.mark }}</span>
            <span>{{ gateShort(g) }}</span>
            <small>{{ formatDist(g.dist) }}</small>
          </button>
        </div>
      </template>

      <div class="detail-actions">
        <a class="primary-link" :href="directionsUrl(detail.at)" target="_blank" rel="noopener noreferrer">{{ t('directions') }}</a>
      </div>
    </section>

    <div v-if="!detail" class="bottom-card">
      <div v-if="selectedCategory" class="active-chip">
        <span class="cat-emoji" :style="{ '--cat-color': selectedCategory.color }" aria-hidden="true">{{ selectedCategory.emoji }}</span>
        <span class="chip-text">
          <strong>{{ T(selectedCategory.name) }}</strong>
          <small>{{ zoneCount(lang, zoneCountFor(selectedCategory.slug)) }}</small>
        </span>
        <button type="button" class="icon-btn" :aria-label="t('clearCategory')" @click="clearCategory">×</button>
      </div>
      <div v-else class="rail-card">
        <p class="rail-title">{{ t('need') }}</p>
        <div class="rail" role="group" :aria-label="t('need')">
          <button v-for="c in data.categories" :key="c.slug" type="button" @click="selectCategory(c)">
            <span class="rail-emoji" :style="{ '--cat-color': c.color }" aria-hidden="true">{{ c.emoji }}</span>
            <small>{{ T(c.name) }}</small>
          </button>
          <button v-for="s in railServices" :key="s.id" type="button" class="service" @click="selectService(s)">
            <span class="rail-emoji" aria-hidden="true">{{ s.icon }}</span>
            <small>{{ serviceDisplayName(s) }}</small>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
