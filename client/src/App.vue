<script setup>
import { computed, provide, watchEffect } from 'vue';
import { useRoute } from 'vue-router';
import { createI18n, isLang, dirOf, DEFAULT_LANG } from './i18n/index.js';
import SiteHeader from './components/SiteHeader.vue';
import SiteFooter from './components/SiteFooter.vue';

const route = useRoute();
const lang = computed(() => (isLang(route.params.lang) ? route.params.lang : DEFAULT_LANG));
const i18n = createI18n(lang);
provide('i18n', i18n);

// Keep <html lang/dir> in step with the route (SSR sets it in the shell).
watchEffect(() => {
  if (import.meta.env.SSR) return;
  document.documentElement.lang = lang.value;
  document.documentElement.dir = dirOf(lang.value);
});
</script>

<template>
  <a class="skip-link" href="#main">{{ i18n.t('a11y.skip') }}</a>
  <SiteHeader />
  <main id="main" class="site-main">
    <!-- Keyed by fullPath so every navigation remounts the page: SEO runs
         fresh and pages never leak state across languages. -->
    <router-view :key="route.fullPath" />
  </main>
  <SiteFooter />
</template>

<style scoped>
.site-main {
  min-height: 60vh;
}
</style>
