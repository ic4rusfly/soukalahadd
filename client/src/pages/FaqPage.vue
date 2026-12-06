<script setup>
import { useI18n } from '../composables/useI18n.js';
import { useSeo, breadcrumbJsonld, crumbs } from '../composables/useSeo.js';

const { t, lang } = useI18n();

useSeo({
  title: `${t('faq.title')} · Souk El Had`,
  description: t('meta.faqDescription'),
  path: `/${lang.value}/faq`,
  jsonld: [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [1, 2, 3, 4, 5, 6].map((n) => ({
        '@type': 'Question',
        name: t(`faq.q${n}`),
        acceptedAnswer: { '@type': 'Answer', text: t(`faq.a${n}`) },
      })),
    },
    breadcrumbJsonld(crumbs(lang.value, t, [{ name: t('faq.title'), path: `/${lang.value}/faq` }])),
  ],
});

const ids = [1, 2, 3, 4, 5, 6];
</script>

<template>
  <div>
    <header class="page-head">
      <div class="container">
        <p class="kicker">{{ t('faq.kicker') }}</p>
        <h1>{{ t('faq.title') }}</h1>
        <p class="lede">{{ t('faq.intro') }}</p>
      </div>
    </header>

    <section class="section">
      <div class="container prose" style="max-width: 820px">
        <details v-for="n in ids" :key="n" class="faq-item">
          <summary>{{ t(`faq.q${n}`) }}</summary>
          <div class="faq-a">{{ t(`faq.a${n}`) }}</div>
        </details>

        <div style="margin-top: 2rem; display: flex; gap: 0.8rem; flex-wrap: wrap">
          <RouterLink class="btn btn-accent" :to="`/${lang}/route`">{{ t('misc.planRoute') }}</RouterLink>
          <RouterLink class="btn btn-secondary" :to="`/${lang}/visit`">{{ t('nav.visit') }}</RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>
