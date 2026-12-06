<script setup>
import { ref, computed, watch, nextTick, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useI18n } from '../composables/useI18n.js';
import { useSeo, breadcrumbJsonld, crumbs } from '../composables/useSeo.js';
import { getMapData } from '../lib/mapData.js';
import { articleEntry } from '../lib/articles.js';
import { emojiOf } from '~shared/categories.js';
import { SOUKMAP_LAYERS } from '~shared/soukmap-layers.js';
import SoukPlan from '../components/SoukPlan.vue';
import LookAround3D from '../components/LookAround3D.vue';

const { t, lang } = useI18n();
const route = useRoute();
const router = useRouter();
const { json } = getMapData();

const q = ref('');
const layer = ref('all');
const focus = ref(null);
const showLayers = ref({ plan: true, alleys: true, pois: true, gates: true, labels: true });
const view = ref('2d');
const mount3d = ref(false); // three.js loads only on first "Look around"
const selCard = ref(null); // { title, meta, latlng, article? } — shared by 2D plan + 3D view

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
    if (layer.value !== 'all' && layer.value !== 'gate') continue;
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
    if (layer.value !== 'all' && !SOUKMAP_LAYERS.find((l) => l.id === layer.value)?.match.includes(p.cat))
      continue;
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
    if (layer.value !== 'all' || !['alley', 'square'].includes(l.kind)) return;
    const name = l.name;
    if (query && !name.toLowerCase().includes(query)) return;
    out.push({
      key: `label-${i}`,
      emoji: l.kind === 'square' ? '🏛️' : '🛣️',
      name,
      meta: t('misc.interiorNames'),
      focus: { type: 'label', id: i },
      latlng: [l.lat, l.lon],
    });
  });
  return out;
});

function setView(v) {
  if (view.value === v) return;
  view.value = v;
  selCard.value = null;
  if (v === '3d') mount3d.value = true;
  else nextTick(() => window.dispatchEvent(new Event('resize')));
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

/** Pin click in the plan or sprite click in the 3D view → shared info card. */
function onSelect(sel) {
  if (!sel) return;
  if (sel.kind === 'gate') {
    const g = sel.data;
    selCard.value = {
      title: `${g.n} · ${g.name[lang.value] || g.name.en}`,
      meta: g.specialty[lang.value] || g.specialty.en,
      latlng: [g.lat, g.lng],
      article: g.article || null,
    };
  } else {
    const p = sel.data;
    selCard.value = {
      title: p.name || t(`cat.${p.cat}`),
      meta: t(`cat.${p.cat}`) + (p.gate ? ` · Gate ${p.gate}` : ''),
      latlng: [p.lat, p.lon],
      article: null,
    };
  }
}

onMounted(() => {
  const gate = Number(route.query.gate);
  if (gate) focus.value = { type: 'gate', id: gate };
  if (route.query.q) q.value = String(route.query.q);
});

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
            type="button"
            class="chip"
            :class="{ active: layer === 'all' }"
            :aria-pressed="layer === 'all'"
            @click="layer = 'all'"
          >
            <span aria-hidden="true">🧺</span>
            {{ t('cat.all') }}
          </button>
          <button
            v-for="c in SOUKMAP_LAYERS"
            :key="c.id"
            type="button"
            class="chip"
            :class="{ active: layer === c.id }"
            :aria-pressed="layer === c.id"
            @click="layer = layer === c.id ? 'all' : c.id"
          >
            <span aria-hidden="true">{{ c.emoji }}</span>
            {{ t(c.key) }}
          </button>
          <button
            type="button"
            class="chip"
            :class="{ active: layer === 'gate' }"
            :aria-pressed="layer === 'gate'"
            @click="layer = layer === 'gate' ? 'all' : 'gate'"
          >
            <span aria-hidden="true">🚪</span>
            {{ t('cat.gate') }}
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
              {{ t('misc.interiorNames') }}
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
        <p class="hero-footnote">{{ t('misc.planCredit') }}</p>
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
        </div>

        <div v-show="view === '2d'" class="view-2d view-plan">
          <SoukPlan :filter="{ q, layer }" :focus="focus" :show-layers="showLayers" @select="onSelect" />
        </div>

        <div v-show="view === '3d'" class="view-3d">
          <LookAround3D v-if="mount3d" :show-layers="showLayers" @select="onSelect" />
        </div>

        <div v-if="selCard" class="look-info" role="dialog" :aria-label="selCard.title">
          <button type="button" class="look-info-close" aria-label="✕" @click="selCard = null">✕</button>
          <strong>{{ selCard.title }}</strong>
          <span class="look-info-meta">{{ selCard.meta }}</span>
          <div class="look-info-actions">
            <button
              type="button"
              class="btn btn-small"
              @click="routeTo(selCard.latlng, selCard.title); selCard = null"
            >
              {{ t('misc.routeHere') }}
            </button>
            <button
              v-if="selCard.article"
              type="button"
              class="btn btn-small btn-ghost"
              @click="openArticle(selCard.article)"
            >
              {{ t('misc.read') }}
            </button>
          </div>
        </div>
      </div>
    </div>
    </div>
  </div>
</template>
