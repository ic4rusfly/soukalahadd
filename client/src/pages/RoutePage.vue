<script setup>
/**
 * A→B itinerary planner + turn-by-turn guidance.
 * Routing runs client-side on the bundled graph (shared/routing.js), so it
 * works offline-ish and renders identically during prerender.
 */
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useI18n } from '../composables/useI18n.js';
import { useSeo, breadcrumbJsonld, crumbs } from '../composables/useSeo.js';
import { getMapData } from '../lib/mapData.js';
import { route as computeRoute, haversine } from '~shared/routing.js';
import { BASES, loadBase, saveBase } from '../lib/basemaps.js';
import MapView from '../components/MapView.vue';
import LookAround3D from '../components/LookAround3D.vue';

const { t, lang } = useI18n();
const route = useRoute();
const router = useRouter();
const { json, graph } = getMapData();

useSeo({
  title: `${t('nav.planner')} · Souk El Had, Agadir`,
  description: t('meta.plannerDescription'),
  path: `/${lang.value}/route`,
  jsonld: [
    breadcrumbJsonld(crumbs(lang.value, t, [{ name: t('nav.planner'), path: `/${lang.value}/route` }])),
  ],
});

/* ---------- endpoints ---------- */
const fromPoint = ref(null); // { latlng:[lat,lon], label }
const toPoint = ref(null);
const fromText = ref('');
const toText = ref('');
const fromOpen = ref(false);
const toOpen = ref(false);
const pickMode = ref(null); // 'from' | 'to'
const errorMsg = ref('');
const toast = ref('');

const suggestions = computed(() => {
  const items = [];
  for (const g of json.gates) {
    items.push({
      key: `g${g.n}`,
      emoji: '🚪',
      label: `${g.n} · ${g.name[lang.value] || g.name.en}`,
      sub: g.specialty[lang.value] || g.specialty.en,
      latlng: [g.lat, g.lng],
    });
  }
  for (const p of json.pois) {
    if (p.cat === 'gate') continue;
    items.push({
      key: p.id,
      emoji: p.id.startsWith('gate/') ? '🚪' : emoji(p.cat),
      label: p.name,
      sub: t(`cat.${p.cat}`) + (p.gate ? ` · Gate ${p.gate}` : ''),
      latlng: [p.lat, p.lon],
    });
  }
  return items;
});

function emoji(cat) {
  const map = {
    fruits: '🥕', spices: '🌶️', meat: '🍖', fish: '🐟', sweets: '🍬', honey: '🍯',
    clothes: '👕', shoes: '👞', leather: '👜', jewelry: '💍', perfumery: '🌸',
    carpets: '🧶', crafts: '🧺', pottery: '🏺', furniture: '🪑', household: '🏠',
    electronics: '📱', books: '📚', music: '🎵', atm: '🏧', money: '💱', post: '📮',
    pharmacy: '💊', health: '👓', eatery: '☕', toilets: '🚻', water: '⛲',
    services: '🛠️', gate: '🚪',
  };
  return map[cat] || '📍';
}

function matchesList(text) {
  const q = text.trim().toLowerCase();
  if (!q) return [];
  return suggestions.value
    .filter((s) => `${s.label} ${s.sub}`.toLowerCase().includes(q))
    .slice(0, 7);
}

function choose(which, item) {
  const pt = { latlng: item.latlng, label: item.label };
  if (which === 'from') {
    fromPoint.value = pt;
    fromText.value = item.label;
    fromOpen.value = false;
  } else {
    toPoint.value = pt;
    toText.value = item.label;
    toOpen.value = false;
  }
}

function useMyLocation(which) {
  if (!navigator.geolocation) {
    showToast(t('p.errGps'));
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const pt = { latlng: [pos.coords.latitude, pos.coords.longitude], label: t('p.myloc') };
      if (which === 'from') {
        fromPoint.value = pt;
        fromText.value = t('p.myloc');
        fromOpen.value = false;
      } else {
        toPoint.value = pt;
        toText.value = t('p.myloc');
        toOpen.value = false;
      }
    },
    () => showToast(t('p.errGps')),
    { enableHighAccuracy: true, timeout: 8000 },
  );
}

function startPick(which) {
  pickMode.value = pickMode.value === which ? null : which;
}

function onPick(latlng) {
  const which = pickMode.value;
  if (!which) return;
  const label = `${latlng[0].toFixed(5)}, ${latlng[1].toFixed(5)}`;
  if (which === 'from') {
    fromPoint.value = { latlng, label };
    fromText.value = label;
  } else {
    toPoint.value = { latlng, label };
    toText.value = label;
  }
  pickMode.value = null;
}

function swap() {
  const a = fromPoint.value;
  fromPoint.value = toPoint.value;
  toPoint.value = a;
  const ta = fromText.value;
  fromText.value = toText.value;
  toText.value = ta;
}

function clearAll() {
  fromPoint.value = null;
  toPoint.value = null;
  fromText.value = '';
  toText.value = '';
  routeResult.value = null;
  errorMsg.value = '';
  pickMode.value = null;
  stopGuidance();
}

/* ---------- routing ---------- */
const routeResult = ref(null);
const currentStep = ref(-1);

const steps = computed(() => routeResult.value?.steps || []);

function calculate() {
  errorMsg.value = '';
  routeResult.value = null;
  currentStep.value = -1;
  if (!fromPoint.value || !toPoint.value) return;
  const res = computeRoute(graph, { from: fromPoint.value.latlng, to: toPoint.value.latlng });
  if (res.ok) {
    routeResult.value = res.route;
    persistQuery();
    nextTick(() => mapRef.value?.fitRoute?.());
  } else if (res.reason === 'no_path') {
    errorMsg.value = t('p.errPath');
  } else {
    errorMsg.value = t('p.errSnap');
  }
}

function persistQuery() {
  if (import.meta.env.SSR) return;
  const qs = new URLSearchParams();
  if (fromPoint.value) {
    qs.set('from', fromPoint.value.latlng.map((n) => n.toFixed(5)).join(','));
    if (fromPoint.value.label) qs.set('fromName', fromPoint.value.label);
  }
  if (toPoint.value) {
    qs.set('to', toPoint.value.latlng.map((n) => n.toFixed(5)).join(','));
    if (toPoint.value.label) qs.set('toName', toPoint.value.label);
  }
  const s = qs.toString();
  history.replaceState(null, '', location.pathname + (s ? `?${s}` : ''));
}

watch([fromPoint, toPoint], () => calculate());

/* ---------- formatting ---------- */
const fmtDist = (m) => (m < 950 ? `${Math.round(m)} m` : `${(m / 1000).toFixed(1)} km`);
const fmtDur = (s) => {
  const min = Math.max(1, Math.round(s / 60));
  return min < 60 ? `${min} min` : `${Math.floor(min / 60)} h ${min % 60 ? (min % 60) : ''}`.trim();
};

const COMPASS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
function compass(bearing = 0) {
  return COMPASS[Math.round(((bearing % 360) + 360) % 360 / 45) % 8];
}

function stepText(st) {
  if (st.type === 'depart') return t('dir.depart', { dir: t(`dir.${compass(st.bearing)}`) });
  if (st.type === 'arrive') return t('dir.arrive');
  const turn =
    st.type === 'continue' || st.type === 'straight'
      ? t('dir.continue')
      : t(`dir.${st.type}`);
  if (st.street) return t('dir.onto', { turn, street: st.street });
  if (st.type === 'continue' || st.type === 'straight') return t('dir.continue');
  return t('dir.onpath', { turn });
}

function stepIcon(type) {
  const icons = {
    depart: '🚩', continue: '⬆️', straight: '⬆️',
    slight_left: '↖️', left: '⬅️', sharp_left: '↙️',
    slight_right: '↗️', right: '➡️', sharp_right: '↘️',
    uturn: '↩️', arrive: '🏁',
  };
  return icons[type] || '⬆️';
}

/* ---------- share & save ---------- */
function showToast(msg) {
  toast.value = msg;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => (toast.value = ''), 2600);
}

async function shareLink() {
  persistQuery();
  try {
    await navigator.clipboard.writeText(location.href);
    showToast(t('p.copied'));
  } catch {
    showToast(t('p.copied'));
  }
}

const savedRoutes = ref([]);
const SAVED_KEY = 'souk.routes';

function loadSaved() {
  try {
    savedRoutes.value = JSON.parse(localStorage.getItem(SAVED_KEY) || '[]');
  } catch {
    savedRoutes.value = [];
  }
}
function saveRoute() {
  if (!routeResult.value || !fromPoint.value || !toPoint.value) return;
  const item = {
    f: fromPoint.value.latlng,
    fl: fromPoint.value.label,
    t: toPoint.value.latlng,
    tl: toPoint.value.label,
    d: Math.round(routeResult.value.distance),
    u: Math.round(routeResult.value.duration),
    ts: Date.now(),
  };
  savedRoutes.value = [item, ...savedRoutes.value.filter((x) => !(x.fl === item.fl && x.tl === item.tl))].slice(0, 8);
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(savedRoutes.value));
  } catch {
    /* ignore */
  }
  showToast(t('misc.saved'));
}
function restoreRoute(item) {
  fromPoint.value = { latlng: item.f, label: item.fl };
  fromText.value = item.fl;
  toPoint.value = { latlng: item.t, label: item.tl };
  toText.value = item.tl;
}
function removeSaved(item) {
  savedRoutes.value = savedRoutes.value.filter((x) => x.ts !== item.ts);
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(savedRoutes.value));
  } catch {
    /* ignore */
  }
}

/* ---------- guidance ---------- */
const guiding = ref(false);
const voiceOn = ref(true);
const pos = ref(null); // { latlng, accuracy }
const traveled = ref(0);
const offRoute = ref(false);
const arrived = ref(false);
let watchId = null;

const progressPct = computed(() => {
  if (!routeResult.value?.distance) return 0;
  return Math.min(100, Math.round((traveled.value / routeResult.value.distance) * 100));
});

const nextStep = computed(() => steps.value[currentStep.value + 1] || null);
const toNextDist = computed(() => {
  if (!nextStep.value || !routeResult.value) return 0;
  return Math.max(0, nextStep.value.offset - traveled.value);
});

function cumulative(coords) {
  const out = [0];
  for (let i = 1; i < coords.length; i++) out.push(out[i - 1] + haversine(coords[i - 1], coords[i]));
  return out;
}
let cum = [];

function nearestOnRoute(latlng) {
  if (!routeResult.value?.coords?.length) return { idx: 0, dist: Infinity };
  let best = { idx: 0, dist: Infinity };
  for (let i = 0; i < routeResult.value.coords.length; i++) {
    const d = haversine(latlng, routeResult.value.coords[i]);
    if (d < best.dist) best = { idx: i, dist: d };
  }
  return best;
}

function announce(text) {
  if (!voiceOn.value || typeof speechSynthesis === 'undefined') return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = { en: 'en-US', fr: 'fr-FR', ar: 'ar-MA', es: 'es-ES', de: 'de-DE', it: 'it-IT' }[lang.value] || 'en-US';
  u.rate = 1;
  speechSynthesis.speak(u);
}

function onPosition(p) {
  if (!guiding.value || !routeResult.value) return;
  const latlng = [p.coords.latitude, p.coords.longitude];
  pos.value = { latlng, accuracy: Math.round(p.coords.accuracy || 0) };
  const near = nearestOnRoute(latlng);

  if (near.dist > 45) {
    if (!offRoute.value) {
      offRoute.value = true;
      showToast(t('g.offroute'));
      announce(t('g.offroute'));
    }
    // Recompute from current position to the original destination.
    const res = computeRoute(graph, { from: latlng, to: toPoint.value.latlng });
    if (res.ok) {
      routeResult.value = res.route;
      cum = cumulative(res.route.coords);
      traveled.value = 0;
      currentStep.value = 0;
      offRoute.value = false;
    }
    return;
  }
  offRoute.value = false;
  traveled.value = cum[near.idx] ?? 0;

  // Current step = last step whose offset <= traveled.
  let idx = 0;
  for (let i = 0; i < steps.value.length; i++) {
    if (steps.value[i].offset <= traveled.value + 1) idx = i;
    else break;
  }
  if (idx !== currentStep.value) {
    currentStep.value = idx;
    const nx = steps.value[idx + 1];
    if (nx && nx.type !== 'arrive') {
      const txt = `${stepText(nx)} — ${t('dir.in', { d: fmtDist(Math.max(0, nx.offset - traveled.value)) })}`;
      announce(txt);
    } else if (!nx) {
      announce(t('g.arrived'));
    }
  }

  // Arrival: near the end of the polyline.
  const end = routeResult.value.coords[routeResult.value.coords.length - 1];
  if (haversine(latlng, end) < 25 || traveled.value >= routeResult.value.distance - 15) {
    arrived.value = true;
    currentStep.value = steps.value.length;
    announce(t('g.arrived'));
    stopGuidance(false);
  }
}

function startGuidance() {
  if (!routeResult.value) return;
  if (!navigator.geolocation) {
    showToast(t('g.enable'));
    return;
  }
  guiding.value = true;
  arrived.value = false;
  offRoute.value = false;
  currentStep.value = 0;
  cum = cumulative(routeResult.value.coords);
  watchId = navigator.geolocation.watchPosition(
    onPosition,
    () => {
      showToast(t('g.enable'));
      stopGuidance();
    },
    { enableHighAccuracy: true, maximumAge: 2000, timeout: 12000 },
  );
  announce(stepText(steps.value[0] || { type: 'depart', bearing: 0 }));
}

function stopGuidance(hideArrived = true) {
  if (watchId !== null && navigator.geolocation) navigator.geolocation.clearWatch(watchId);
  watchId = null;
  guiding.value = false;
  if (hideArrived) arrived.value = false;
}

/* ---------- map ---------- */
const mapRef = ref(null);
const base = ref('streets');
const view = ref('2d');
const mount3d = ref(false); // three.js loads only on first "Look around"

watch(base, (v) => saveBase(v));

function setView(v) {
  if (view.value === v) return;
  view.value = v;
  if (v === '3d') mount3d.value = true;
  else nextTick(() => mapRef.value?.invalidateSize?.());
}

onMounted(() => {
  base.value = loadBase();
  loadSaved();
  const fq = route.query.from;
  const tq = route.query.to;
  if (fq && /^-?[\d.]+,-?[\d.]+$/.test(String(fq))) {
    const latlng = String(fq).split(',').map(Number);
    const label = String(route.query.fromName || '').slice(0, 80) || `${latlng[0].toFixed(5)}, ${latlng[1].toFixed(5)}`;
    fromPoint.value = { latlng, label };
    fromText.value = label;
  }
  if (tq && /^-?[\d.]+,-?[\d.]+$/.test(String(tq))) {
    const latlng = String(tq).split(',').map(Number);
    const label = String(route.query.toName || '').slice(0, 80) || `${latlng[0].toFixed(5)}, ${latlng[1].toFixed(5)}`;
    toPoint.value = { latlng, label };
    toText.value = label;
  }
  if (route.query.gate) {
    const g = json.gates.find((x) => x.n === Number(route.query.gate));
    if (g) {
      toPoint.value = { latlng: [g.lat, g.lng], label: `${g.n} · ${g.name[lang.value] || g.name.en}` };
      toText.value = toPoint.value.label;
    }
  }
});

onBeforeUnmount(() => stopGuidance());
</script>

<template>
  <div>
    <header class="page-head">
      <div class="container">
        <p class="kicker">{{ t('nav.planner') }}</p>
        <h1>{{ t('misc.routeTitle') }}</h1>
        <p class="lede">{{ t('misc.routeDesc') }}</p>
      </div>
    </header>

    <div class="container">
    <div class="route-layout" style="margin-block: 1.5rem">
      <!-- FORM + STEPS -->
      <div>
        <form class="route-form" @submit.prevent="calculate">
          <div class="route-endpoints">
            <div class="endpoint from">
              <span class="dot" aria-hidden="true" />
              <label for="ep-from">{{ t('p.from') }}</label>
              <input
                id="ep-from"
                v-model="fromText"
                type="text"
                autocomplete="off"
                :placeholder="t('p.searchOrigin')"
                @input="fromOpen = true"
                @focus="fromOpen = true"
                @blur="fromOpen = false"
              />
              <div v-if="fromOpen && fromText && matchesList(fromText).length" class="lang-menu" style="position: static; margin-top: 0.3rem">
                <button
                  v-for="s in matchesList(fromText)"
                  :key="s.key"
                  type="button"
                  class="lang-option"
                  @mousedown.prevent="choose('from', s)"
                >
                  {{ s.emoji }} {{ s.label }} <small style="color: var(--ink-soft)">— {{ s.sub }}</small>
                </button>
              </div>
              <div class="endpoint-extra">
                <button type="button" class="mini-btn" @click="useMyLocation('from')">
                  📍 {{ t('p.myloc') }}
                </button>
                <button
                  type="button"
                  class="mini-btn"
                  :class="{ active: pickMode === 'from' }"
                  @click="startPick('from')"
                >
                  🖱️ {{ t('p.pick') }}
                </button>
              </div>
            </div>

            <div class="swap-row">
              <button type="button" class="mini-btn" :aria-label="t('p.swap')" @click="swap">⇅ {{ t('p.swap') }}</button>
            </div>

            <div class="endpoint to">
              <span class="dot" aria-hidden="true" />
              <label for="ep-to">{{ t('p.to') }}</label>
              <input
                id="ep-to"
                v-model="toText"
                type="text"
                autocomplete="off"
                :placeholder="t('p.searchDest')"
                @input="toOpen = true"
                @focus="toOpen = true"
                @blur="toOpen = false"
              />
              <div v-if="toOpen && toText && matchesList(toText).length" class="lang-menu" style="position: static; margin-top: 0.3rem">
                <button
                  v-for="s in matchesList(toText)"
                  :key="s.key"
                  type="button"
                  class="lang-option"
                  @mousedown.prevent="choose('to', s)"
                >
                  {{ s.emoji }} {{ s.label }} <small style="color: var(--ink-soft)">— {{ s.sub }}</small>
                </button>
              </div>
              <div class="endpoint-extra">
                <button type="button" class="mini-btn" @click="useMyLocation('to')">
                  📍 {{ t('p.myloc') }}
                </button>
                <button
                  type="button"
                  class="mini-btn"
                  :class="{ active: pickMode === 'to' }"
                  @click="startPick('to')"
                >
                  🖱️ {{ t('p.pick') }}
                </button>
              </div>
            </div>
          </div>

          <p v-if="pickMode" class="callout" style="margin-bottom: 0">
            <strong>🖱️ {{ pickMode === 'from' ? t('p.fromLabel') : t('p.toLabel') }}</strong>
            {{ t('map.modeStart') }}
          </p>

          <div style="display: flex; gap: 0.6rem; margin-top: 1rem; flex-wrap: wrap">
            <button class="btn btn-accent" type="submit" :disabled="!fromPoint || !toPoint">
              {{ t('p.calc') }}
            </button>
            <button class="btn btn-secondary" type="button" @click="clearAll">{{ t('p.clear') }}</button>
            <button class="btn btn-secondary" type="button" @click="shareLink" :disabled="!routeResult">
              🔗 {{ t('p.share') }}
            </button>
          </div>

          <p v-if="errorMsg" class="callout" role="alert" style="margin-bottom: 0">{{ errorMsg }}</p>

          <!-- SUMMARY -->
          <div v-if="routeResult" class="route-summary">
            <div class="stat">
              <strong>{{ fmtDist(routeResult.distance) }}</strong>
              <span>{{ t('p.distance') }}</span>
            </div>
            <div class="stat">
              <strong>{{ fmtDur(routeResult.duration) }}</strong>
              <span>{{ t('p.duration') }}</span>
            </div>
          </div>

          <div v-if="routeResult" style="display: flex; gap: 0.6rem; margin-top: 0.8rem; flex-wrap: wrap">
            <button v-if="!guiding" class="btn" type="button" @click="startGuidance">
              🧭 {{ t('g.start') }}
            </button>
            <button v-else class="btn btn-accent" type="button" @click="stopGuidance()">
              ⏹ {{ t('g.stop') }}
            </button>
            <button class="btn btn-secondary" type="button" @click="saveRoute">
              {{ t('misc.saveRoute') }}
            </button>
          </div>
        </form>

        <!-- GUIDANCE BANNER -->
        <div v-if="guiding || arrived" class="guide-banner" role="status">
          <template v-if="arrived">
            <div class="next-turn">🎉 {{ t('g.arrived') }}</div>
          </template>
          <template v-else>
            <div style="display: flex; justify-content: space-between; gap: 1rem; align-items: baseline">
              <span class="next-turn">
                {{ nextStep ? stepIcon(nextStep.type) + ' ' + stepText(nextStep) : '🏁 ' + t('dir.arrive') }}
              </span>
              <strong v-if="nextStep">{{ t('dir.in', { d: fmtDist(toNextDist) }) }}</strong>
            </div>
            <div style="display: flex; justify-content: space-between; gap: 0.6rem; font-size: 0.85rem; opacity: 0.9; margin-top: 0.3rem">
              <span>{{ offRoute ? '⚠️ ' + t('g.offroute') : '📍 ' + t('g.tracking') }}</span>
              <span v-if="pos">{{ t('g.gps', { d: pos.accuracy }) }}</span>
            </div>
            <label style="display: inline-flex; gap: 0.4em; font-size: 0.85rem; margin-top: 0.4rem; cursor: pointer">
              <input v-model="voiceOn" type="checkbox" />
              🔊 {{ t('g.announce') }}
            </label>
            <div class="progress"><i :style="{ width: progressPct + '%' }" /></div>
          </template>
        </div>

        <!-- STEPS -->
        <div v-if="routeResult" class="card" style="margin-top: 1rem">
          <h3>{{ t('p.steps') }}</h3>
          <ol class="steps">
            <li
              v-for="(st, i) in steps"
              :key="i"
              class="step"
              :class="{ current: i === currentStep, done: guiding && i < currentStep }"
            >
              <span class="turn" aria-hidden="true">{{ stepIcon(st.type) }}</span>
              <span class="body">
                <strong>{{ stepText(st) }}</strong>
                <span class="sub">
                  {{ fmtDist(st.distance) }}
                  <template v-if="st.duration"> · ~{{ fmtDur(st.duration) }}</template>
                </span>
              </span>
            </li>
          </ol>
          <div style="display: flex; gap: 0.6rem; flex-wrap: wrap; margin-top: 0.6rem">
            <button class="mini-btn" type="button" @click="shareLink">🔗 {{ t('p.share') }}</button>
          </div>
        </div>

        <div v-else class="card" style="margin-top: 1rem">
          <p class="empty-state" style="padding: 1rem">{{ t('p.empty') }}</p>
        </div>

        <!-- SAVED -->
        <div class="card" style="margin-top: 1rem">
          <h3>{{ t('saved.title') }}</h3>
          <p v-if="!savedRoutes.length" class="hero-footnote">{{ t('saved.empty') }}</p>
          <ul v-else class="poi-list">
            <li v-for="(s, i) in savedRoutes" :key="s.ts" style="display: flex; gap: 0.4rem; align-items: center">
              <button type="button" class="poi-item" @click="restoreRoute(s)">
                <span class="emoji" aria-hidden="true">🧭</span>
                <span>
                  <span class="name">{{ s.fl }} → {{ s.tl }}</span>
                  <span class="meta">{{ fmtDist(s.d) }} · {{ fmtDur(s.u) }}</span>
                </span>
              </button>
              <button
                type="button"
                class="mini-btn"
                :title="t('p.clear')"
                :aria-label="t('p.clear')"
                @click="removeSaved(s)"
              >
                ✕
              </button>
            </li>
          </ul>
        </div>
      </div>

      <!-- MAP -->
      <div class="map-canvas" style="min-height: 620px; border: 1px solid var(--line); border-radius: var(--radius-lg); position: sticky; top: calc(var(--header-h) + 12px)">
        <div class="map-toolbar">
          <span v-if="pickMode && view === '2d'" style="padding: 0.35em 0.8em; font-size: 0.85rem">
            🖱️ {{ t('map.modeStart') }}
          </span>
          <div class="seg" role="group" :aria-label="t('map.viewAria')">
            <button
              type="button"
              :class="{ active: view === '2d' }"
              :aria-pressed="view === '2d'"
              @click="setView('2d')"
            >
              {{ t('map.view2d') }}
            </button>
            <button
              type="button"
              :class="{ active: view === '3d' }"
              :aria-pressed="view === '3d'"
              @click="setView('3d')"
            >
              {{ t('map.view3d') }}
            </button>
          </div>
          <div v-if="view === '2d'" class="seg" role="group" :aria-label="t('map.baseAria')">
            <button
              v-for="b in BASES"
              :key="b.id"
              type="button"
              :class="{ active: base === b.id }"
              :aria-pressed="base === b.id"
              @click="base = b.id"
            >
              {{ t(b.key) }}
            </button>
          </div>
        </div>

        <div v-show="view === '2d'" class="view-2d">
          <MapView
            ref="mapRef"
            :route="routeResult"
            :start="fromPoint?.latlng || null"
            :end="toPoint?.latlng || null"
            :pick="pickMode"
            :filter="null"
            :base="base"
            @pick="onPick"
          />
        </div>
        <div v-show="view === '3d'" class="view-3d">
          <LookAround3D v-if="mount3d" :route="routeResult" />
        </div>
      </div>
    </div>

    <div v-if="toast" class="toast" role="status">{{ toast }}</div>
    </div>
  </div>
</template>
