<script setup>
import { useI18n } from '../composables/useI18n.js';
import { useSeo, breadcrumbJsonld, crumbs } from '../composables/useSeo.js';

const { t, lang } = useI18n();

useSeo({
  title: `${t('terms.title')} · Souk El Had`,
  description: t('terms.description'),
  path: `/${lang.value}/terms`,
  jsonld: [
    breadcrumbJsonld(crumbs(lang.value, t, [{ name: t('terms.title'), path: `/${lang.value}/terms` }])),
  ],
});

const sections = [
  { title: 'terms.audienceTitle', body: 'terms.audience' },
  { title: 'terms.localTitle', body: 'terms.local' },
  { title: 'terms.mapTitle', body: 'terms.map' },
  { title: 'terms.responsibleTitle', body: 'terms.responsible' },
  { title: 'terms.linksTitle', body: 'terms.links' },
  { title: 'terms.updatesTitle', body: 'terms.updates' },
];
</script>

<template>
  <div>
    <header class="page-head">
      <div class="container">
        <p class="kicker">{{ t('footer.terms') }}</p>
        <h1>{{ t('terms.title') }}</h1>
        <p class="lede">{{ t('terms.lede') }}</p>
        <p class="hero-footnote">{{ t('terms.updated') }}</p>
      </div>
    </header>

    <section class="section">
      <div class="container prose">
        <section v-for="s in sections" :key="s.title" style="margin-bottom: 2rem">
          <h2>{{ t(s.title) }}</h2>
          <p>{{ t(s.body) }}</p>
        </section>
        <p>{{ t('terms.return') }}</p>
        <RouterLink class="btn btn-secondary" :to="`/${lang}`">← {{ t('misc.backHome') }}</RouterLink>
      </div>
    </section>
  </div>
</template>
