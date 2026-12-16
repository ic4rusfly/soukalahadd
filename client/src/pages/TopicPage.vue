<script setup>
import { ref, computed } from 'vue';
import { useRoute } from 'vue-router';
import { useI18n } from '../composables/useI18n.js';
import { useSeo, breadcrumbJsonld, crumbs } from '../composables/useSeo.js';

const { t, lang } = useI18n();
const route = useRoute();
const topic = computed(() => route.meta.topic || 'history');

const TITLE_KEYS = {
  history: 'page.history.metaTitle',
  culture: 'topic.cultureTitle',
  agriculture: 'topic.agricultureTitle',
  nearby: 'topic.nearbyTitle',
};

useSeo({
  title: `${t(TITLE_KEYS[topic.value])} · Souk El Had`,
  description: t(`page.${topic.value}.description`),
  path: `/${lang.value}/${topic.value}`,
  jsonld: [
    breadcrumbJsonld(
      crumbs(lang.value, t, [{ name: t(TITLE_KEYS[topic.value]), path: `/${lang.value}/${topic.value}` }]),
    ),
  ],
});

const CONFIG = {
  history: {
    warn: 'page.history.warn',
    sections: [
      { title: 'page.history.nameTitle', body: 'page.history.name' },
      { title: 'page.history.portugueseTitle', body: 'page.history.portuguese' },
      { title: 'page.history.crisisTitle', body: 'page.history.crisis' },
      { title: 'page.history.independenceTitle', body: 'page.history.independence' },
      { title: 'page.history.quakeTitle', body: 'page.history.quake' },
      { title: 'page.history.soukTitle', body: 'page.history.souk' },
      { title: 'page.history.tradeTitle', body: 'page.history.trade' },
      { title: 'page.history.rebuildTitle', body: 'page.history.rebuild' },
    ],
    sources: [
      { label: 'page.history.visitSource', url: 'https://visitagadir.com/en/destinations/souk-el-had-the-big-market/' },
      { label: 'page.history.britannicaSource', url: 'https://www.britannica.com/place/Agadir-Morocco' },
      { label: 'page.history.moroccoSource', url: 'https://www.britannica.com/place/Morocco' },
      { label: 'page.history.archnetSource', url: 'https://www.archnet.org/authorities/3483' },
      { label: 'page.history.oufellaSource', url: 'https://www.agadir-oufella.ma/en/history/' },
      { label: 'page.history.citySource', url: 'https://agadir.ma/en/sustainable-agadir/history/' },
    ],
  },
  culture: {
    warn: 'page.culture.warn',
    sections: [
      { title: 'page.culture.languagesTitle', body: 'page.culture.languages', extra: ['page.culture.phrases'] },
      { title: 'page.culture.musicTitle', body: 'page.culture.music' },
      {
        title: 'page.culture.flavoursTitle',
        body: null,
        paras: ['page.culture.amalou', 'page.culture.argan', 'page.culture.honey', 'page.culture.foods', 'page.culture.allergies'],
      },
    ],
    sources: [
      { label: 'page.culture.gastronomySource', url: 'https://explore-agadirsoussmassa.com/en/gastronomy-of-souss-massa/' },
      { label: 'page.culture.timitar', url: 'https://www.timitar.ma/' },
      { label: 'page.culture.unescoSource', url: 'https://www.unesco.org/en/mab/arganeraie' },
    ],
  },
  agriculture: {
    warn: 'page.agriculture.warn',
    sections: [
      { title: 'page.agriculture.plainTitle', body: 'page.agriculture.plain' },
      { title: 'page.agriculture.arganTitle', body: 'page.agriculture.argan' },
      { title: 'page.agriculture.waterTitle', body: 'page.agriculture.water' },
      { title: 'page.agriculture.visitorTitle', body: 'page.agriculture.visitor' },
    ],
    sources: [
      { label: 'page.agriculture.council', url: 'https://www.soussmassa.ma/en/agriculture' },
      { label: 'page.agriculture.horticulture', url: 'https://www.agroberichtenbuitenland.nl/actueel/nieuws/2025/03/27/note-on-the-horticulture-sector-in-morocco' },
      { label: 'page.agriculture.unescoSource', url: 'https://www.unesco.org/en/mab/arganeraie' },
    ],
  },
  nearby: {
    warn: 'page.nearby.warn',
    sections: [
      { title: 'page.nearby.paradiseTitle', body: 'page.nearby.paradise' },
      { title: 'page.nearby.imouzzerTitle', body: 'page.nearby.imouzzer' },
      { title: 'page.nearby.taghazoutTitle', body: 'page.nearby.taghazout' },
      { title: 'page.nearby.tamriTitle', body: 'page.nearby.tamri' },
      { title: 'page.nearby.oufellaTitle', body: 'page.nearby.oufella' },
      { title: 'page.nearby.crocoparcTitle', body: 'page.nearby.crocoparc' },
      { title: 'page.nearby.museumsTitle', body: 'page.nearby.museums' },
      { title: 'page.nearby.beachTitle', body: 'page.nearby.beach' },
    ],
    sources: [{ label: 'page.nearby.tourism', url: 'https://www.visitmorocco.com/en' }],
    note: 'page.nearby.local',
  },
};

const cfg = computed(() => CONFIG[topic.value] || CONFIG.history);

/* History extras: photos + click-to-load videos. */
const YT = { one: '43zh08wdI3s', two: 'iZndWClI9Wc' };
const loadedVideo = ref(null);
function loadVideo(which) {
  loadedVideo.value = which;
}

const photos = [
  {
    src: '/assets/history/agadir-founti-port-1930.jpg',
    altKey: 'page.history.photoPortAlt',
    capKey: 'page.history.photoPortCaption',
    creditKey: 'page.history.photoPortCredit',
  },
  {
    src: '/assets/history/agadir-founti-beach-1930.jpg',
    altKey: 'page.history.photoBeachAlt',
    capKey: 'page.history.photoBeachCaption',
    creditKey: 'page.history.photoBeachCredit',
  },
];
</script>

<template>
  <div>
    <header class="page-head">
      <div class="container">
        <p class="kicker">{{ t('nav.explore') }}</p>
        <h1>{{ t(TITLE_KEYS[topic]) }}</h1>
        <p class="lede">{{ t(`page.${topic}.description`) }}</p>
        <div class="callout">
          <strong>⚠️ {{ t(cfg.warn) }}</strong>
        </div>
      </div>
    </header>

    <section class="section">
      <div class="container prose">
        <template v-for="s in cfg.sections" :key="s.title">
          <h2>{{ t(s.title) }}</h2>
          <p v-if="s.body">{{ t(s.body) }}</p>
          <p v-for="x in s.extra || []" :key="x">{{ t(x) }}</p>
          <template v-if="s.paras">
            <p v-for="x in s.paras" :key="x">{{ t(x) }}</p>
          </template>
        </template>

        <!-- Photos (history) -->
        <template v-if="topic === 'history'">
          <h2>{{ t('page.history.photosTitle') }}</h2>
          <p>{{ t('page.history.photosIntro') }}</p>
          <div class="grid grid-2">
            <figure v-for="p in photos" :key="p.src" class="card" style="padding: 0.8rem">
              <img :src="p.src" :alt="t(p.altKey)" loading="lazy" width="800" height="560" />
              <figcaption style="margin-top: 0.6rem; font-size: 0.88rem">
                {{ t(p.capKey) }}
                <span class="hero-footnote" style="display: block">
                  {{ t(p.creditKey) }} ·
                  <a href="https://commons.wikimedia.org/" target="_blank" rel="noopener">
                    {{ t('page.history.photoCommons') }}
                  </a>
                  · {{ t('page.history.photoCCBYSA') }}
                </span>
              </figcaption>
            </figure>
          </div>

          <h2>{{ t('page.history.videosTitle') }}</h2>
          <p>{{ t('page.history.videosIntro') }}</p>
          <div class="grid grid-2">
            <div v-for="v in [{ k: 'one', title: 'videoOneTitle', desc: 'videoOneDescription', load: 'videoOneLoad', credit: 'videoOneCredit' }, { k: 'two', title: 'videoTwoTitle', desc: 'videoTwoDescription', load: 'videoTwoLoad', credit: 'videoTwoCredit' }]" :key="v.k" class="card">
              <h3>{{ t(`page.history.${v.title}`) }}</h3>
              <p>{{ t(`page.history.${v.desc}`) }}</p>
              <div
                v-if="loadedVideo === v.k"
                style="position: relative; aspect-ratio: 16 / 9; background: #000; border-radius: 12px; overflow: hidden"
              >
                <iframe
                  :src="`https://www.youtube-nocookie.com/embed/${YT[v.k]}?autoplay=1`"
                  :title="t(`page.history.${v.title}`)"
                  style="position: absolute; inset: 0; width: 100%; height: 100%; border: 0"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowfullscreen
                />
              </div>
              <button
                v-else
                type="button"
                class="btn btn-secondary"
                @click="loadVideo(v.k)"
              >
                ▶ {{ t(`page.history.${v.load}`) }}
              </button>
              <p class="hero-footnote">
                {{ t(`page.history.${v.credit}`) }} · {{ t('page.history.videoPrivacy') }}
              </p>
            </div>
          </div>
        </template>

        <!-- Sources -->
        <h2>{{ t('footer.source') }}</h2>
        <ul>
          <li v-for="s in cfg.sources" :key="s.label">
            <a :href="s.url" target="_blank" rel="noopener">{{ t(s.label) }} ↗</a>
          </li>
        </ul>
        <p v-if="cfg.note" class="hero-footnote">{{ t(cfg.note) }}</p>

        <div style="display: flex; gap: 0.8rem; flex-wrap: wrap; margin-top: 2rem">
          <RouterLink class="btn btn-secondary" :to="`/${lang}/explore`">
            ← {{ t('nav.explore') }}
          </RouterLink>
          <RouterLink class="btn" :to="`/${lang}/route`">{{ t('misc.planRoute') }}</RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>
