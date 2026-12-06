<script setup>
import { useI18n } from '../composables/useI18n.js';

const { t, lang } = useI18n();
const VISIT_AGADIR =
  'https://visitagadir.com/en/destinations/souk-el-had-the-big-market/';

const year = 2026;
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-grid">
      <div class="footer-brand">
        <strong>Souk El Had</strong>
        <span class="footer-tag">{{ t('brand.tagline') }}</span>
        <p class="footer-note">{{ t('footer.note') }}</p>
        <p class="footer-hours">
          <span aria-hidden="true">🕐</span>
          {{ t('footer.hoursNote') }}
        </p>
        <p class="footer-source">
          {{ t('footer.source') }}
          <a :href="VISIT_AGADIR" target="_blank" rel="noopener">visitagadir.com ↗</a>
        </p>
      </div>

      <nav class="footer-col" :aria-label="t('footer.legalAria')">
        <RouterLink :to="`/${lang}/explore`">{{ t('nav.explore') }}</RouterLink>
        <RouterLink :to="`/${lang}/faq`">{{ t('faq.title') }}</RouterLink>
        <RouterLink :to="`/${lang}/privacy`">{{ t('footer.privacy') }}</RouterLink>
        <RouterLink :to="`/${lang}/terms`">{{ t('footer.terms') }}</RouterLink>
      </nav>

      <div class="footer-col">
        <RouterLink :to="`/${lang}/map`">{{ t('nav.map') }}</RouterLink>
        <RouterLink :to="`/${lang}/route`">{{ t('nav.planner') }}</RouterLink>
        <RouterLink :to="`/${lang}/notes`">{{ t('nav.notes') }}</RouterLink>
        <a href="#main" @click.prevent="window.scrollTo({ top: 0, behavior: 'smooth' })">
          {{ t('footer.top') }}
        </a>
      </div>
    </div>
    <div class="container footer-base">
      <span>© {{ year }} Souk El Had guide · Agadir, Morocco</span>
      <span class="footer-osm">Map data © OpenStreetMap contributors</span>
    </div>
  </footer>
</template>
