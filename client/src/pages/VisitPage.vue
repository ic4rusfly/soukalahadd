<script setup>
import { useI18n } from '../composables/useI18n.js';
import { useSeo, breadcrumbJsonld, crumbs } from '../composables/useSeo.js';
import gates from '../data/gates.json';

const { t, lang } = useI18n();

useSeo({
  title: `${t('nav.visit')} · Souk El Had, Agadir`,
  description: t('meta.visitDescription'),
  path: `/${lang.value}/visit`,
  jsonld: [
    breadcrumbJsonld(crumbs(lang.value, t, [{ name: t('nav.visit'), path: `/${lang.value}/visit` }])),
  ],
});

const VISIT_AGADIR = 'https://visitagadir.com/en/destinations/souk-el-had-the-big-market/';

const GOOGLE_DIR =
  'https://www.google.com/maps/dir/?api=1&destination=30.4128,-9.5796';
const sections = [
  { title: 'page.souk.overviewTitle', body: 'page.souk.overview' },
  { title: 'page.souk.hoursTitle', body: 'page.souk.hours', extra: ['page.souk.closed', 'page.souk.hoursCaveat', 'page.souk.quieter'] },
  { title: 'page.souk.gatesTitle', body: 'page.souk.gates' },
  { title: 'page.souk.browseTitle', body: 'page.souk.browse', extra: ['page.souk.checkGoods', 'page.souk.compare', 'page.souk.price'] },
  { title: 'page.souk.respectTitle', body: 'page.souk.respect' },
  { title: 'page.souk.foodTitle', body: 'page.souk.food', extra: ['page.souk.foodTip'] },
  { title: 'page.souk.nameTitle', body: 'page.souk.name' },
];
</script>

<template>
  <div>
    <header class="page-head">
      <div class="container">
        <p class="kicker">{{ t('nav.visit') }}</p>
        <h1>{{ t('page.souk.overviewTitle') }}</h1>
        <p class="lede">{{ t('page.souk.description') }}</p>
        <div class="callout">
          <strong>⚠️ {{ t('page.souk.warn') }}</strong>
        </div>
      </div>
    </header>

    <section class="section">
      <div class="container grid grid-2">
        <div class="card">
          <span class="card-icon" aria-hidden="true">🕐</span>
          <h3>{{ t('misc.hours') }}</h3>
          <p><strong>{{ t('misc.hoursValue') }}</strong></p>
          <p class="hero-footnote">{{ t('page.souk.hoursCaveat') }}</p>
        </div>
        <div class="card">
          <span class="card-icon" aria-hidden="true">📍</span>
          <h3>{{ t('misc.address') }}</h3>
          <p>{{ t('misc.addressValue') }}</p>
          <p class="hero-footnote">{{ t('misc.coords') }}: 30.4128, −9.5796</p>
        </div>
      </div>

      <div class="container prose" style="margin-top: 2rem">
        <template v-for="s in sections" :key="s.title">
          <h2>{{ t(s.title) }}</h2>
          <p>{{ t(s.body) }}</p>
          <p v-for="x in s.extra || []" :key="x">{{ t(x) }}</p>
        </template>

        <h2>{{ t('misc.gatesTitle') }}</h2>
        <p>{{ t('misc.gatesDesc') }}</p>
      </div>

      <div class="container grid grid-3" style="margin-top: 1rem">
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

      <div class="container" style="margin-top: 2rem; display: flex; gap: 0.8rem; flex-wrap: wrap">
        <RouterLink class="btn btn-accent" :to="`/${lang}/map`">{{ t('misc.planRoute') }}</RouterLink>
        <a class="btn btn-secondary" :href="`/${lang}/map`">{{ t('misc.viewMap') }}</a>
        <a class="btn btn-secondary" :href="GOOGLE_DIR" target="_blank" rel="noopener">
          {{ t('map.googleCta') }} ↗
        </a>
        <a class="btn btn-secondary" :href="VISIT_AGADIR" target="_blank" rel="noopener">
          {{ t('footer.source') }} ↗
        </a>
      </div>
      <div class="container">
        <p class="hero-footnote">{{ t('page.souk.sourceNote') }}</p>
      </div>
    </section>
  </div>
</template>
