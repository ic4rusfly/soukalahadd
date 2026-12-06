<script setup>
import { ref, computed, watch, onMounted, nextTick } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useI18n } from '../composables/useI18n.js';
import { useSeo, breadcrumbJsonld, crumbs } from '../composables/useSeo.js';
import { getMapData } from '../lib/mapData.js';
import { articleEntry } from '../lib/articles.js';
import { BASES, loadBase, saveBase } from '../lib/basemaps.js';
import { CATEGORIES, emojiOf } from '~shared/categories.js';
import MapView from '../components/MapView.vue';
import LookAround3D from '../components/LookAround3D.vue';

const { t, lang } = useI18n();
const route = useRoute();
const router = useRouter();
const { json } = getMapData();

const q = ref('');
const cat = ref('all');
const focus = ref(null);
const showLayers = ref({ plan: true, alleys: true, pois: true, gates: true, labels: true });
const view = ref('2d');
const base = ref('streets');
const mount3d = ref(false); // three.js loads only on first "Look around"
const mapRef = ref(null);
const sel3d = ref(null); // { title, meta, latlng, article? }

useSeo({
  title: t('map.title'),
  description: t('meta.wayfindingDescription'),
  path: `/${lang.value}/map`,
  jsonld: [
    breadcrumbJsonld(crumbs(lang.value, t, [{ name: t('map.header'), path: `/${lang.value}/map` }])),
  ],
});

const results = computed(() => {
  const query = q.value.trim().toLowerCase();
  const out = [];
  for (const g of json.gates) {
    if (cat.value !== 'all' && cat.value !== 'gate') continue;
    const hay = `${g.n} ${g.name.en} ${g.name[lang.value] || ''} ${g.specialty.en}`.toLowerCase();
    if (query && !hay.includes(query)) continue;
    out.push({
      key: `gate-${g.n}`,
      emoji: '🚪',
      name: `${g.n} · ${g.name[lang.value] || g.name.en}`,
      meta: g.specialty[lang.value] || g.specialty.en,
      focus: { type: 'gate', id: g.n },
      latlng: [g.lat, g.lng],
      article: g.article,
    });
  }
  for (const p of json.pois) {
    if (p.cat === 'gate') continue;
    if (cat.value !== 'all' && cat.value !== p.cat) continue;
    const hay = `${p.name} ${t(`cat.${p.cat}`)}`.toLowerCase();
    if (query && !hay.includes(query)) continue;
    out.push({
      key: p.id,
      emoji: emojiOf(p.cat),
      name: p.name,
      meta: t(`cat.${p.cat}`) + (p.gate ? ` · Gate ${p.gate}` : ''),
      focus: { type: 'poi', id: p.id },
      latlng: [p.lat, p.lon],
    });
  }
  (json.labels || []).forEach((l, i) => {
    if (cat.value !== 'all') return;
    const name = lang.value === 'ar' && l.ar ? l.ar : l.name;
    if (query && !name.toLowerCase().includes(query)) return;
    out.push({
      key: `label-${i}`,
      emoji: l.kind === 'place' ? '🏛️' : '🛣️',
      name,
      meta: t('misc.streetNames'),
      focus: { type: 'label', id: i },
      latlng: [l.lat, l.lon],
    });
  });
  return out;
});

function setView(v) {
  if (view.value === v) return;
  view.value = v;
  sel3d.value = null;
  if (v === '3d') mount3d.value = true;
  else nextTick(() => mapRef.value?.invalidateSize());
}

function focusItem(item) {
  if (view.value !== '2d') setView('2d');
  focus.value = null;
  requestAnimationFrame(() => {
    focus.value = item.focus;
  });
}

function routeFrom(latlng, name) {
  router.push({
    name: 'route',
    params: { lang: lang.value },
    query: { from: latlng.join(','), fromName: name },
  });
}
function routeTo(latlng, name) {
  router.push({
    name: 'route',
    params: { lang: lang.value },
    query: { to: latlng.join(','), toName: name },
  });
}
function openArticle(slug) {
  const e = articleEntry(lang.value, slug) || articleEntry('en', slug);
  if (e) router.push(`/${lang.value}/${e.category}/${slug}`);
}

/** Sprite click inside the 3D view → corner info card. */
function on3dSelect(sel) {
  if (!sel) return;
  if (sel.kind === 'gate') {
    const g = sel.data;
    sel3d.value = {
      title: `${g.n} · ${g.name[lang.value] || g.name.en}`,
      meta: g.specialty[lang.value] || g.specialty.en,
      latlng: [g.lat, g.lng],
      article: g.article || null,
    };
  } else {
    const p = sel.data;
    sel3d.value = {
      title: p.name,
      meta: t(`cat.${p.cat}`) + (p.gate ? ` · Gate ${p.gate}` : ''),
      latlng: [p.lat, p.lon],
      article: null,
    };
  }
}

function locate() {
  if (!navigator.geolocation) return;
  if (view.value !== '2d') setView('2d');
  navigator.geolocation.getCurrentPosition(
    (pos) => mapRef.value?.flyTo([pos.coords.latitude, pos.coords.longitude], 17),
    () => {},
    { enableHighAccuracy: true, timeout: 8000 },
  );
}

onMounted(() => {
  const gate = Number(route.query.gate);
  if (gate) focus.value = { type: 'gate', id: gate };
  if (route.query.q) q.value = String(route.query.q);
  base.value = loadBase();
});

watch(base, (v) => saveBase(v));

const legend = [
  { key: 'map.legendMarket', color: '#f2e3c2', border: '#c9a86a' },
  { key: 'map.legendBuildings', color: '#d9dcd4', border: '#8d9488' },
  { key: 'map.legendAnnex', color: '#cfe0dc', border: '#7fa8a2' },
  { key: 'map.legendPlaza', color: '#ece7db', border: '#b9b2a0' },
];
</script>

<template>
  <div>
    <header class="page-head">
      <div class="container">
        <p class="kicker">{{ t('nav.map') }}</p>
        <h1>{{ t('map.header') }}</h1>
        <p class="lede">{{ t('meta.wayfindingDescription') }}</p>
      </div>
    </header>

    <div class="container">
    <div class="map-layout">
      <aside class="map-side">
        <div class="search-box">
          <span class="search-icon" aria-hidden="true">🔍</span>
          <input
            v-model="q"
            type="search"
            :placeholder="t('p.searchDest')"
            :aria-label="t('p.searchDest')"
          />
        </div>

        <div class="chip-row" role="group" :aria-label="t('misc.categories')">
          <button
            v-for="c in CATEGORIES"
            :key="c.id"
            type="button"
            class="chip"
            :class="{ active: cat === c.id }"
            :aria-pressed="cat === c.id"
            @click="cat = cat === c.id ? 'all' : c.id"
          >
            <span aria-hidden="true">{{ c.emoji }}</span>
            {{ t(`cat.${c.id}`) }}
          </button>
        </div>

        <h3 style="margin-top: 1.1rem">{{ t('misc.results') }} ({{ results.length }})</h3>
        <ul class="poi-list" role="list">
          <li v-for="r in results.slice(0, 40)" :key="r.key">
            <button type="button" class="poi-item" @click="focusItem(r)">
              <span class="emoji" aria-hidden="true">{{ r.emoji }}</span>
              <span>
                <span class="name">{{ r.name }}</span>
                <span class="meta">{{ r.meta }}</span>
              </span>
            </button>
          </li>
        </ul>
        <p v-if="!results.length" class="empty-state">{{ t('misc.noResults') }}</p>

        <div class="card" style="margin-top: 1.2rem">
          <strong>{{ t('misc.layers') }}</strong>
          <div class="chip-row" style="margin-top: 0.6rem">
            <button
              type="button"
              class="chip"
              :class="{ active: showLayers.plan }"
              :aria-pressed="showLayers.plan"
              @click="showLayers.plan = !showLayers.plan"
            >
              {{ t('misc.plan') }}
            </button>
            <button
              type="button"
              class="chip"
              :class="{ active: showLayers.alleys }"
              :aria-pressed="showLayers.alleys"
              @click="showLayers.alleys = !showLayers.alleys"
            >
              {{ t('misc.alleys') }}
            </button>
            <button
              type="button"
              class="chip"
              :class="{ active: showLayers.pois }"
              :aria-pressed="showLayers.pois"
              @click="showLayers.pois = !showLayers.pois"
            >
              {{ t('misc.pois') }}
            </button>
            <button
              type="button"
              class="chip"
              :class="{ active: showLayers.gates }"
              :aria-pressed="showLayers.gates"
              @click="showLayers.gates = !showLayers.gates"
            >
              {{ t('misc.gatesLayer') }}
            </button>
            <button
              type="button"
              class="chip"
              :class="{ active: showLayers.labels }"
              :aria-pressed="showLayers.labels"
              @click="showLayers.labels = !showLayers.labels"
            >
              {{ t('misc.streetNames') }}
            </button>
          </div>
        </div>

        <div class="card" style="margin-top: 1.2rem">
          <strong>{{ t('map.legendTitle') }}</strong>
          <ul style="list-style: none; padding: 0; margin: 0.6rem 0 0">
            <li
              v-for="l in legend"
              :key="l.key"
              style="display: flex; align-items: center; gap: 0.6rem; padding: 0.25rem 0"
            >
              <span
                aria-hidden="true"
                style="width: 20px; height: 14px; border-radius: 4px; display: inline-block"
                :style="{ background: l.color, border: `1px solid ${l.border}` }"
              />
              {{ t(l.key) }}
            </li>
          </ul>
        </div>

        <p class="hero-footnote">{{ t('map.planDisclaimer') }}</p>
        <p class="hero-footnote">{{ t('map.help').replace(/\n/g, ' · ') }}</p>
      </aside>

      <div class="map-canvas">
        <div class="map-toolbar" role="group" :aria-label="t('map.viewAria')">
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
          <button v-if="view === '2d'" type="button" class="loc-btn" @click="locate">
            📍 {{ t('misc.useMyLoc') }}
          </button>
        </div>

        <div v-show="view === '2d'" class="view-2d">
          <MapView
            ref="mapRef"
            :filter="{ q, cat }"
            :focus="focus"
            :show-layers="showLayers"
            :base="base"
            @route-from="routeFrom"
            @route-to="routeTo"
            @open-article="openArticle"
          />
        </div>

        <div v-show="view === '3d'" class="view-3d">
          <LookAround3D v-if="mount3d" :show-layers="showLayers" @select="on3dSelect" />
          <div v-if="sel3d" class="look-info" role="dialog" :aria-label="sel3d.title">
            <button type="button" class="look-info-close" aria-label="✕" @click="sel3d = null">✕</button>
            <strong>{{ sel3d.title }}</strong>
            <span class="look-info-meta">{{ sel3d.meta }}</span>
            <div class="look-info-actions">
              <button type="button" class="btn btn-small" @click="routeTo(sel3d.latlng, sel3d.title)">
                {{ t('misc.routeHere') }}
              </button>
              <button
                v-if="sel3d.article"
                type="button"
                class="btn btn-small btn-ghost"
                @click="openArticle(sel3d.article)"
              >
                {{ t('misc.read') }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  </div>
</template>
