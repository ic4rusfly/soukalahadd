<script setup>
/**
 * SoukPlan — the market plan view (2D) of the map page.
 *
 * A self-contained vector plan of Souk El Had drawn from the project's own
 * OpenStreetMap-derived geometry (© OpenStreetMap contributors, ODbL — the
 * same base data soukmap.com builds on): real souk cells, alley corridors,
 * numbered gates, POI pins, and the interior alley/square names captured
 * from soukmap.com's public page. Rendered with our own styling — no tile
 * server, no third-party map library.
 *
 * Interactions: drag to pan, wheel/pinch to zoom, buttons to zoom/reset,
 * pins emit select, focus prop centers + pulses a target.
 */
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue';
import { useI18n } from '../composables/useI18n.js';
import { getMapData } from '../lib/mapData.js';
import { emojiOf } from '~shared/categories.js';
import { layerMatches } from '~shared/soukmap-layers.js';

const props = defineProps({
  filter: { type: Object, default: null }, // { q, layer }
  focus: { type: Object, default: null }, // { type: 'poi'|'gate'|'label', id }
  showLayers: { type: Object, default: () => ({}) },
});
const emit = defineEmits(['select']);
const { t } = useI18n();

const { json } = getMapData();

/* ---------- projection (local metres → plan units) ---------- */
const [[latMin, lonMin], [latMax, lonMax]] = json.bounds;
const LAT0 = (latMin + latMax) / 2;
const KX = 111320 * Math.cos((LAT0 * Math.PI) / 180); // metres per degree lon
const KY = 110540; // metres per degree lat
const M = 2; // plan units per metre
const PAD = 34;
const W = (lonMax - lonMin) * KX * M + PAD * 2;
const H = (latMax - latMin) * KY * M + PAD * 2;

function project(ll) {
  return [PAD + (ll[1] - lonMin) * KX * M, PAD + (latMax - ll[0]) * KY * M];
}

/* ---------- geometry paths ---------- */
function ringToPath(ring) {
  return (
    ring
      .map((c, i) => {
        const [x, y] = project([c[1], c[0]]);
        return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join('') + 'Z'
  );
}
function geomToPath(geom) {
  if (geom.type === 'Polygon') return geom.coordinates.map(ringToPath).join(' ');
  if (geom.type === 'MultiPolygon') return geom.coordinates.map((p) => p.map(ringToPath).join(' ')).join(' ');
  return '';
}
const planPaths = json.polygons.features.map((f) => ({
  d: geomToPath(f.geometry),
  cls: `p-${f.properties?.class || 'market'}`,
}));

function wayPoints(w) {
  return w.g.map((c) => project(c).map((v) => v.toFixed(1)).join(',')).join(' ');
}
const streetLines = json.ways.filter((w) => w.src === 'street');
const alleyLines = json.ways.filter((w) => w.src === 'path');

/* ---------- interior names (soukmap capture) ---------- */
const interiorSquares = computed(() =>
  (json.labels || [])
    .map((l, i) => ({ ...l, idx: i, xy: project([l.lat, l.lon]) }))
    .filter((l) => l.kind === 'square'),
);
const interiorAlleys = computed(() => {
  // rotate each alley label along its nearest real corridor
  const near = (xy) => {
    let best = null;
    for (const w of alleyLines) {
      for (let i = 1; i < w.g.length; i++) {
        const [ax, ay] = project(w.g[i - 1]);
        const [bx, by] = project(w.g[i]);
        const mx = (ax + bx) / 2;
        const my = (ay + by) / 2;
        const d = Math.hypot(mx - xy[0], my - xy[1]);
        if (!best || d < best.d) best = { d, ang: (Math.atan2(by - ay, bx - ax) * 180) / Math.PI };
      }
    }
    return best ? best.ang : 0;
  };
  return (json.labels || [])
    .map((l, i) => ({ ...l, idx: i, xy: project([l.lat, l.lon]) }))
    .filter((l) => l.kind === 'alley')
    .map((l) => {
      let a = near(l.xy);
      if (a > 90 || a < -90) a += 180;
      return { ...l, rot: a };
    });
});

/* ---------- filtering ---------- */
const q = computed(() => (props.filter?.q || '').trim().toLowerCase());
const layerId = computed(() => props.filter?.layer || 'all');
function poiHay(p) {
  return `${p.name || ''} ${t(`cat.${p.cat}`)}`.toLowerCase();
}
function poiOn(p) {
  if (!layerMatches(layerId.value, p.cat)) return false;
  if (q.value && !poiHay(p).includes(q.value)) return false;
  return true;
}
function gateOn(g) {
  if (layerId.value !== 'all' && layerId.value !== 'gate') return false;
  if (!q.value) return true;
  return `${g.n} ${g.name.en} ${g.name[langKey.value] || ''}`.toLowerCase().includes(q.value);
}
const langKey = computed(() => (typeof window !== 'undefined' ? document.documentElement.lang || 'en' : 'en'));

const pois = computed(() => json.pois.filter((p) => p.cat !== 'gate'));
const gates = json.gates;

/* ---------- pan & zoom ---------- */
const scale = ref(1);
const tx = ref(0);
const ty = ref(0);
const anim = ref(false);
const svgEl = ref(null);
const pxPerUnit = ref(1);

const rootTransform = computed(() => `translate(${tx.value.toFixed(1)} ${ty.value.toFixed(1)}) scale(${scale.value})`);

function clampT() {
  tx.value = Math.min(0, Math.max(W * (1 - scale.value), tx.value));
  ty.value = Math.min(0, Math.max(H * (1 - scale.value), ty.value));
}
function zoomAt(sx, sy, factor) {
  const ns = Math.min(8, Math.max(1, scale.value * factor));
  if (ns === scale.value) return;
  const px = (sx - tx.value) / scale.value;
  const py = (sy - ty.value) / scale.value;
  scale.value = ns;
  tx.value = sx - px * ns;
  ty.value = sy - py * ns;
  clampT();
}
function onWheel(e) {
  e.preventDefault();
  const r = svgEl.value.getBoundingClientRect();
  const sx = (e.clientX - r.left) * (W / r.width);
  const sy = (e.clientY - r.top) * (H / r.height);
  zoomAt(sx, sy, e.deltaY < 0 ? 1.18 : 1 / 1.18);
}
function zoomBtn(f) {
  anim.value = true;
  zoomAt(W / 2, H / 2, f);
  animOff();
}
function reset() {
  anim.value = true;
  scale.value = 1;
  tx.value = 0;
  ty.value = 0;
  animOff();
}
let animTimer = null;
function animOff() {
  clearTimeout(animTimer);
  animTimer = setTimeout(() => (anim.value = false), 620);
}

/* pointers: drag + pinch */
const pointers = new Map();
let pinchD = 0;
function svgPoint(e) {
  const r = svgEl.value.getBoundingClientRect();
  return [(e.clientX - r.left) * (W / r.width), (e.clientY - r.top) * (H / r.height)];
}
function onDown(e) {
  svgEl.value.setPointerCapture?.(e.pointerId);
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pointers.size === 2) {
    const [a, b] = [...pointers.values()];
    pinchD = Math.hypot(a.x - b.x, a.y - b.y);
  }
}
function onMove(e) {
  if (!pointers.has(e.pointerId)) return;
  const prev = pointers.get(e.pointerId);
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pointers.size === 2) {
    const [a, b] = [...pointers.values()];
    const d = Math.hypot(a.x - b.x, a.y - b.y);
    if (pinchD > 0 && d > 0) {
      const r = svgEl.value.getBoundingClientRect();
      const mx = ((a.x + b.x) / 2 - r.left) * (W / r.width);
      const my = ((a.y + b.y) / 2 - r.top) * (H / r.height);
      zoomAt(mx, my, d / pinchD);
    }
    pinchD = d;
    return;
  }
  const r = svgEl.value.getBoundingClientRect();
  const k = W / r.width;
  tx.value += (e.clientX - prev.x) * k;
  ty.value += (e.clientY - prev.y) * k;
  clampT();
}
function onUp(e) {
  pointers.delete(e.pointerId);
  if (pointers.size < 2) pinchD = 0;
}

/* ---------- selection ---------- */
const selKey = ref(null);
function pick(kind, data, key, latlng) {
  selKey.value = key;
  emit('select', { kind, data, latlng });
}

/* ---------- focus + pulse ---------- */
const pulse = ref(null);
function centerOn(lat, lon, target = 3.4) {
  const [px, py] = project([lat, lon]);
  anim.value = true;
  scale.value = Math.max(scale.value, target);
  tx.value = W / 2 - px * scale.value;
  ty.value = H / 2 - py * scale.value;
  clampT();
  animOff();
  pulse.value = { x: px, y: py, key: (pulse.value?.key || 0) + 1 };
  clearTimeout(pulse._t);
  pulse._t = setTimeout(() => (pulse.value = null), 2100);
}
watch(
  () => props.focus,
  (f) => {
    if (!f) return;
    if (f.type === 'poi') {
      const p = json.pois.find((x) => x.id === f.id);
      if (p) centerOn(p.lat, p.lon);
    } else if (f.type === 'gate') {
      const g = json.gates.find((x) => x.n === Number(f.id));
      if (g) centerOn(g.lat, g.lng);
    } else if (f.type === 'label') {
      const l = (json.labels || [])[Number(f.id)];
      if (l) centerOn(l.lat, l.lon);
    }
  },
);

function measure() {
  const r = svgEl.value?.getBoundingClientRect();
  if (r && r.width) pxPerUnit.value = Math.min(r.width / W, r.height / H);
}
onMounted(() => {
  measure();
  window.addEventListener('resize', measure);
});
onBeforeUnmount(() => {
  window.removeEventListener('resize', measure);
  clearTimeout(animTimer);
  clearTimeout(pulse?._t);
});
</script>

<template>
  <div class="souk-plan">
    <svg
      ref="svgEl"
      :viewBox="`0 0 ${W} ${H}`"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      :aria-label="t('map.canvasAria')"
      @wheel="onWheel"
      @pointerdown="onDown"
      @pointermove="onMove"
      @pointerup="onUp"
      @pointercancel="onUp"
    >
      <g :class="{ 'plan-root': true, anim }" :transform="rootTransform">
        <!-- market cells / buildings / annexes / open spaces -->
        <g v-if="showLayers.plan !== false" class="layer-plan">
          <path v-for="(p, i) in planPaths" :key="i" :d="p.d" :class="p.cls" />
        </g>

        <!-- surrounding streets + walking alleys -->
        <g v-if="showLayers.alleys !== false" class="layer-alleys">
          <polyline v-for="w in streetLines" :key="'s' + w.id" :points="wayPoints(w)" class="w-street" />
          <polyline v-for="w in alleyLines" :key="'a' + w.id" :points="wayPoints(w)" class="w-alley" />
        </g>

        <!-- interior names (soukmap) -->
        <g v-if="showLayers.labels !== false" class="layer-names">
          <text
            v-for="l in interiorAlleys"
            :key="'la' + l.idx"
            class="lbl lbl-alley"
            :transform="`translate(${l.xy[0]} ${l.xy[1]}) rotate(${l.rot})`"
            text-anchor="middle"
            dominant-baseline="middle"
            >{{ l.name }}</text
          >
          <text
            v-for="l in interiorSquares"
            :key="'ls' + l.idx"
            class="lbl lbl-square"
            :x="l.xy[0]"
            :y="l.xy[1]"
            text-anchor="middle"
            dominant-baseline="middle"
            >{{ l.name }}</text
          >
        </g>

        <!-- numbered gates -->
        <g v-if="showLayers.gates !== false" class="layer-gates">
          <g
            v-for="g in gates"
            :key="'g' + g.n"
            class="gate"
            :class="{ dim: !gateOn(g), on: selKey === 'g' + g.n }"
            :transform="`translate(${project([g.lat, g.lng]).map((v) => v.toFixed(1)).join(' ')})`"
            @click.stop="pick('gate', g, 'g' + g.n, [g.lat, g.lng])"
          >
            <title>{{ g.n }} · {{ g.name[langKey] || g.name.en }}</title>
            <circle r="8" />
            <text dy="0.36em">{{ g.n }}</text>
          </g>
        </g>

        <!-- POI pins -->
        <g v-if="showLayers.pois !== false" class="layer-pois">
          <text
            v-for="p in pois"
            :key="p.id"
            class="pin"
            :class="{ dim: !poiOn(p), on: selKey === p.id }"
            :x="project([p.lat, p.lon])[0]"
            :y="project([p.lat, p.lon])[1]"
            text-anchor="middle"
            dominant-baseline="central"
            @click.stop="pick('poi', p, p.id, [p.lat, p.lon])"
          >
            <title>{{ p.name || t(`cat.${p.cat}`) }}</title>
            {{ emojiOf(p.cat) }}
          </text>
        </g>

        <circle v-if="pulse" :key="pulse.key" class="pulse" :cx="pulse.x" :cy="pulse.y" r="10" />
      </g>
    </svg>

    <!-- fixed overlays -->
    <div class="plan-north" aria-hidden="true">↑ N</div>
    <div class="plan-zoom">
      <button type="button" :aria-label="t('map.zoomIn')" @click="zoomBtn(1.5)">+</button>
      <button type="button" :aria-label="t('map.zoomOut')" @click="zoomBtn(1 / 1.5)">−</button>
      <button type="button" :aria-label="t('map.zoomReset')" @click="reset">⌖</button>
    </div>
    <div class="plan-scale" aria-hidden="true">
      <span class="bar" :style="{ width: 200 * scale * pxPerUnit + 'px' }"></span>
      <span class="num">100 m</span>
    </div>
  </div>
</template>

<style scoped>
.souk-plan {
  position: absolute;
  inset: 0;
  background: var(--paper, #f7f4ed);
  overflow: hidden;
  touch-action: none;
  user-select: none;
}
svg {
  width: 100%;
  height: 100%;
  display: block;
  cursor: grab;
  direction: ltr;
}
svg:active {
  cursor: grabbing;
}
.plan-root {
  will-change: transform;
}
.plan-root.anim {
  transition: transform 0.55s cubic-bezier(0.22, 0.8, 0.3, 1);
}
@media (prefers-reduced-motion: reduce) {
  .plan-root.anim {
    transition: none;
  }
}

/* plan colors — same palette as the legend card */
.p-market {
  fill: #f2e3c2;
  stroke: #c9a86a;
  stroke-width: 0.8;
}
.p-building {
  fill: #d9dcd4;
  stroke: #8d9488;
  stroke-width: 0.8;
}
.p-teal {
  fill: #cfe0dc;
  stroke: #7fa8a2;
  stroke-width: 0.8;
}
.p-plaza {
  fill: #ece7db;
  stroke: #b9b2a0;
  stroke-width: 0.8;
}

.w-street {
  fill: none;
  stroke: #e7e0d2;
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.w-alley {
  fill: none;
  stroke: #f7f4ed;
  stroke-width: 3.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.lbl {
  paint-order: stroke;
  stroke: rgba(252, 250, 246, 0.92);
  stroke-width: 3;
  stroke-linejoin: round;
  pointer-events: none;
}
.lbl-square {
  font-family: var(--serif, Georgia, serif);
  font-weight: 700;
  font-size: 10.5px;
  letter-spacing: 0.03em;
  fill: #6b6152;
}
.lbl-alley {
  font-family: var(--sans, system-ui, sans-serif);
  font-style: italic;
  font-weight: 600;
  font-size: 8.5px;
  fill: #8a8172;
}

.gate {
  cursor: pointer;
}
.gate circle {
  fill: #34483a;
  stroke: #f7f4ed;
  stroke-width: 2;
}
.gate text {
  font-family: var(--sans, system-ui, sans-serif);
  font-size: 9.5px;
  font-weight: 700;
  fill: #fff;
}
.gate.on circle {
  stroke: #b95b3f;
  stroke-width: 3;
}

.pin {
  font-size: 17px;
  cursor: pointer;
}
.pin.on {
  filter: drop-shadow(0 0 3px #b95b3f);
}

.dim {
  opacity: 0.13;
  pointer-events: none;
}

.pulse {
  fill: none;
  stroke: #b95b3f;
  stroke-width: 2.5;
  animation: plan-pulse 0.7s ease-out 3;
  pointer-events: none;
}
@keyframes plan-pulse {
  from {
    r: 6;
    opacity: 1;
  }
  to {
    r: 26;
    opacity: 0;
  }
}

/* fixed overlays */
.plan-north {
  position: absolute;
  top: 10px;
  right: 12px;
  font: 700 0.78rem var(--sans, system-ui, sans-serif);
  color: #6b6152;
  background: rgba(252, 250, 246, 0.85);
  border: 1px solid var(--line, #e3ddd0);
  border-radius: 8px;
  padding: 0.15rem 0.5rem;
  pointer-events: none;
}
.plan-zoom {
  position: absolute;
  top: 44px;
  right: 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.plan-zoom button {
  width: 34px;
  height: 34px;
  border: 1px solid var(--line, #e3ddd0);
  border-radius: 9px;
  background: rgba(252, 250, 246, 0.92);
  font: 600 1rem/1 var(--sans, system-ui, sans-serif);
  color: #4a4a42;
  cursor: pointer;
}
.plan-zoom button:hover {
  background: #fff;
}
.plan-scale {
  position: absolute;
  bottom: 12px;
  left: 12px;
  display: flex;
  flex-direction: column;
  gap: 3px;
  pointer-events: none;
}
.plan-scale .bar {
  height: 4px;
  border: 1px solid #6b6152;
  border-top: 0;
  display: block;
  max-width: 60vw;
  transition: width 0.2s;
}
.plan-scale .num {
  font: 600 0.72rem var(--sans, system-ui, sans-serif);
  color: #6b6152;
}
</style>
