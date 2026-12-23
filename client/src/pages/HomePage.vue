<script setup>
import { ref, computed, onMounted } from 'vue';
import { useI18n } from '../composables/useI18n.js';
import { useSeo, localBusinessJsonld } from '../composables/useSeo.js';
import { MARKET } from '../config.js';
import gates from '../data/gates.json';
import SoukExplainers from '../components/SoukExplainers.vue';

/* 'the souk right now' — open/closed from the real schedule (Morocco, UTC+1) */
const openNow = ref(null);
onMounted(() => {
  const now = new Date(Date.now() + (new Date().getTimezoneOffset() + 60) * 60000);
  const day = now.getDay(); // 1 = Monday — the souk's closed day
  const h = now.getHours() + now.getMinutes() / 60;
  openNow.value = day !== 1 && h >= 9 && h < 20;
});

const { t, lang, tp, tlist, structured } = useI18n();

useSeo({
  title: t('meta.title'),
  description: t('meta.description'),
  path: `/${lang.value}`,
  jsonld: [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Souk El Had, Agadir — Visitor Guide',
      url: '/',
      inLanguage: ['en', 'fr', 'ar', 'es', 'de', 'it'],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'TouristAttraction',
      name: 'Souk El Had',
      alternateName: 'Souq El Had · سوق الحد',
      description: t('meta.description'),
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Avenue Abderrahim Bouabid',
        addressLocality: 'Agadir',
        postalCode: '80033',
        addressRegion: 'Souss-Massa',
        addressCountry: 'MA',
      },
      geo: { '@type': 'GeoCoordinates', latitude: MARKET.lat, longitude: MARKET.lon },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '09:00',
          closes: '20:00',
        },
      ],
      isAccessibleForFree: true,
      publicAccess: true,
    },
    localBusinessJsonld(),
  ],
});

const marketGroups = computed(() => tlist('market'));
const phrases = computed(() => tlist('phrases').slice(0, 3));
const faqIds = ['q1', 'q2', 'q3'];

const stats = [
  { n: '13+', label: () => t('facts.area') },
  { n: '3,000+', label: () => t('facts.shops') },
  { n: '13', label: () => t('facts.gates') },
];

const topics = [
  { to: 'history', icon: '🏛️', titleKey: 'topic.cultureTitle', descKey: 'page.history.description', name: 'history' },
  { to: 'culture', icon: '🎵', titleKey: 'topic.cultureTitle', descKey: 'page.culture.description', name: 'culture' },
  { to: 'agriculture', icon: '🌿', titleKey: 'topic.agricultureTitle', descKey: 'page.agriculture.description', name: 'agriculture' },
  { to: 'nearby', icon: '🌊', titleKey: 'topic.nearbyTitle', descKey: 'page.nearby.description', name: 'nearby' },
];
// History gets its own meta title key.
topics[0].titleKey = 'page.history.metaTitle';

const GOOGLE_MAPS =
  'https://www.google.com/maps/search/?api=1&query=Souk+El+Had+Agadir+Morocco';
</script>

<template>
  <div>
    <!-- HERO — the gate -->
    <section class="hero hero-v3">
      <div class="container hero-v3-grid">
        <div class="hero-copy">
          <p class="hero-kicker">
            <span class="kicker-diamond" aria-hidden="true"></span>
            {{ t('hero.eyebrow') }}
          </p>
          <h1 class="hero-display">
            <span class="hero-wordmark">
              <span class="hero-word-outline">Souk</span>
              <span class="hero-word-solid">El Had</span>
            </span>
            <span class="hero-hook">{{ t('hero.title1') }} <em>{{ t('hero.title2') }}</em></span>
            <span class="hero-arabic" lang="ar" dir="rtl">سوق الأحد — أكادير</span>
          </h1>
          <p class="lede">{{ t('hero.description') }}</p>
          <div class="hero-actions">
            <RouterLink class="btn btn-accent" :to="`/${lang}/map`">
              {{ t('hero.primary') }}
            </RouterLink>
            <RouterLink class="btn btn-secondary" :to="`/${lang}/visit`">
              {{ t('hero.secondary') }}
            </RouterLink>
            <a
              class="btn btn-secondary"
              href="https://www.google.com/maps/dir/?api=1&destination=30.4128,-9.5796"
              target="_blank"
              rel="noopener"
            >
              {{ t('hero.google') }} ↗
            </a>
          </div>
          <ul class="hero-chips" :aria-label="t('hero.footnote')">
            <li class="badge"><span aria-hidden="true">🕐</span> {{ t('hero.chipHours') }}</li>
            <li class="badge"><span aria-hidden="true">💵</span> {{ t('hero.chipCash') }}</li>
            <li>
              <RouterLink class="badge badge-link" :to="`/${lang}/notes`">
                <span aria-hidden="true">🗣️</span> {{ t('hero.chipPhrases') }}
              </RouterLink>
            </li>
          </ul>
          <p class="hero-footnote">{{ t('hero.footnote') }}</p>
        </div>

        <div class="hero-visual">
          <figure class="hero-arch">
            <div class="hero-picture">
              <img
                src="/assets/publications/anime-souk-aerial.jpg"
                :alt="t('hero.imageAlt')"
                width="960"
                height="1152"
              />
              <div v-if="openNow !== null" class="hero-now" role="status">
                <span class="now-dot" :class="openNow ? 'on' : 'off'" aria-hidden="true"></span>
                <span class="now-text">
                  <strong>{{ openNow ? t('hero.nowOpen') : t('hero.nowClosed') }}</strong>
                  <small>{{ t('hero.chipHours') }}</small>
                </span>
              </div>
            </div>
            <div class="hero-stamp" role="note" :aria-label="t('hero.stamp.aria')">
              <span class="overline">{{ t('hero.stamp.overline') }}</span>
              <span class="big">13+<small>{{ t('hero.stamp.unit') }}</small></span>
              <span class="caption">{{ t('hero.stamp.caption') }}</span>
            </div>
          </figure>
        </div>
      </div>
      <span class="hero-cue" aria-hidden="true">↓</span>
    </section>

    <!-- STATS -->
    <section class="section" :aria-label="t('facts.aria')">
      <div class="container stats">
        <div v-for="s in stats" :key="s.n" class="stat">
          <strong>{{ s.n }}</strong>
          <span>{{ s.label() }}</span>
        </div>
        <div class="stat">
          <strong>{{ t('facts.kind') }}</strong>
          <span>{{ t('facts.market') }}</span>
        </div>
      </div>
    </section>

    <div class="zellige-band" aria-hidden="true"></div>

    <!-- HOW IT WORKS -->
    <SoukExplainers />

    <!-- FINDS -->
    <section class="section section-alt">
      <div class="container">
        <header class="section-head">
          <p class="kicker">{{ t('finds.kicker') }}</p>
          <h2>{{ t('finds.title') }}</h2>
          <p class="lede">{{ t('finds.intro') }}</p>
        </header>
        <div class="grid grid-3">
          <RouterLink
            v-for="g in marketGroups"
            :key="g.id"
            class="card card-link"
            :to="`/${lang}/finds`"
          >
            <span class="card-icon" aria-hidden="true">{{ g.icon }}</span>
            <h3>{{ g.title }}</h3>
            <p>{{ g.desc }}</p>
          </RouterLink>
        </div>
        <p style="margin-top: 1.4rem">
          <RouterLink class="btn btn-secondary" :to="`/${lang}/finds`">
            {{ t('nav.finds') }} →
          </RouterLink>
        </p>
      </div>
    </section>

    <!-- PLANNER -->
    <section class="section">
      <div class="container">
        <header class="section-head">
          <p class="kicker">{{ t('nav.map') }}</p>
          <h2>{{ t('planner.title') }}</h2>
          <p class="lede">{{ t('misc.routeDesc') }}</p>
        </header>
        <div class="grid grid-3">
          <div class="card">
            <span class="card-icon" aria-hidden="true">📍</span>
            <h3>{{ t('p.from') }}</h3>
            <p>{{ t('p.myloc') }} — {{ t('misc.useMyLoc') }}</p>
          </div>
          <div class="card">
            <span class="card-icon" aria-hidden="true">🧭</span>
            <h3>{{ t('dir.arrive') }}</h3>
            <p>{{ t('p.steps') }} · {{ t('p.distance') }} · {{ t('p.duration') }}</p>
          </div>
          <div class="card">
            <span class="card-icon" aria-hidden="true">🗣️</span>
            <h3>{{ t('g.announce') }}</h3>
            <p>{{ t('g.tracking') }} — {{ t('g.next') }}.</p>
          </div>
        </div>
        <p style="margin-top: 1.4rem">
          <RouterLink class="btn btn-accent" :to="`/${lang}/map`">
            {{ t('misc.planRoute') }}
          </RouterLink>
        </p>
      </div>
    </section>

    <!-- PHRASES -->
    <section class="section section-alt">
      <div class="container">
        <header class="section-head">
          <p class="kicker">{{ t('phrases.kicker') }}</p>
          <h2>{{ t('phrases.title') }}</h2>
          <p class="lede">{{ t('phrases.intro') }}</p>
        </header>
        <div class="phrase-list">
          <div v-for="p in phrases" :key="p.latin" class="phrase">
            <div>
              <div class="ar" lang="ar" dir="rtl">{{ p.arabic }}</div>
              <div class="latin">{{ p.latin }}</div>
              <div class="meaning">{{ p.meaning }}</div>
            </div>
          </div>
        </div>
        <p style="margin-top: 1.4rem">
          <RouterLink class="btn btn-secondary" :to="`/${lang}/notes`">
            {{ t('nav.notes') }} →
          </RouterLink>
        </p>
      </div>
    </section>

    <!-- FAQ -->
    <section class="section">
      <div class="container">
        <header class="section-head">
          <p class="kicker">{{ t('nav.explore') }}</p>
          <h2>{{ t('faq.title') }}</h2>
          <p class="lede">{{ t('faq.intro') }}</p>
        </header>
        <div class="prose" style="max-width: 820px">
          <details v-for="id in faqIds" :key="id" class="faq-item">
            <summary>{{ t(`faq.${id}`) }}</summary>
            <div class="faq-a">{{ t(`faq.a${id.slice(1)}`) }}</div>
          </details>
        </div>
        <p style="margin-top: 1.4rem">
          <RouterLink class="btn btn-secondary" :to="`/${lang}/faq`">
            {{ t('faq.title') }} →
          </RouterLink>
        </p>
      </div>
    </section>

    <!-- MORE TOPICS -->
    <section class="section section-alt">
      <div class="container">
        <header class="section-head">
          <p class="kicker">{{ t('more.kicker') }}</p>
          <h2>{{ t('more.title') }}</h2>
          <p class="lede">{{ t('more.intro') }}</p>
        </header>
        <div class="grid grid-3" role="list" :aria-label="t('more.topicsAria')">
          <RouterLink
            v-for="topic in topics"
            :key="topic.name"
            class="card card-link"
            :to="`/${lang}/${topic.to}`"
            role="listitem"
          >
            <span class="card-icon" aria-hidden="true">{{ topic.icon }}</span>
            <h3>{{ t(topic.titleKey) }}</h3>
            <p>{{ t(topic.descKey) }}</p>
          </RouterLink>
          <a class="card card-link" :href="`/${lang}/map`">
            <span class="card-icon" aria-hidden="true">🗺️</span>
            <h3>{{ t('more.mapTitle') }}</h3>
            <p>{{ t('more.mapText') }}</p>
            <strong>{{ t('more.openMap') }} →</strong>
          </a>
          <RouterLink class="card card-link" :to="`/${lang}/explore`">
            <span class="card-icon" aria-hidden="true">📚</span>
            <h3>{{ t('nav.explore') }}</h3>
            <p>{{ t('more.languageNote') }}</p>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- NAVIGATE -->
    <section class="section">
      <div class="container">
        <header class="section-head">
          <p class="kicker">{{ t('navigate.kicker') }}</p>
          <h2 v-html="t('navigate.title')"></h2>
          <p class="lede">{{ t('navigate.intro') }}</p>
        </header>
        <div class="grid grid-4">
          <RouterLink
            v-for="g in gates"
            :key="g.n"
            class="card card-link"
            :to="`/${lang}/map?place=${g.appSlug}`"
          >
            <span class="card-icon" aria-hidden="true">🚪 {{ g.n }}</span>
            <h3>{{ g.name[lang] || g.name.en }}</h3>
            <p>{{ g.specialty[lang] || g.specialty.en }}</p>
          </RouterLink>
        </div>
        <p style="margin-top: 1.4rem; display: flex; gap: 0.8rem; flex-wrap: wrap">
          <RouterLink class="btn" :to="`/${lang}/map`">{{ t('misc.planRoute') }}</RouterLink>
          <a class="btn btn-secondary" :href="GOOGLE_MAPS" target="_blank" rel="noopener">
            {{ t('navigate.map') }} ↗
          </a>
        </p>
        <p class="hero-footnote">{{ t('navigate.mapNote') }}</p>
      </div>
    </section>
  </div>
</template>
