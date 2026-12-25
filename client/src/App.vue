<script setup>
import { computed, ref, provide, watchEffect, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { createI18n, isLang, dirOf, DEFAULT_LANG } from './i18n/index.js';
import SiteHeader from './components/SiteHeader.vue';
import SiteFooter from './components/SiteFooter.vue';

const route = useRoute();
// adminLang lets the /admin panel pick its own language (ar/fr/en) without
// touching the public site, which always follows the route's :lang param.
const adminLang = ref(null);
const lang = computed(() =>
  adminLang.value || (isLang(route.params.lang) ? route.params.lang : DEFAULT_LANG),
);
const setLang = (code) => { adminLang.value = isLang(code) ? code : null; };
const i18n = createI18n(lang, setLang);
provide('i18n', i18n);

// Keep <html lang/dir> in step with the route (SSR sets it in the shell).
watchEffect(() => {
  if (import.meta.env.SSR) return;
  document.documentElement.lang = lang.value;
  document.documentElement.dir = dirOf(lang.value);
});

onMounted(() => {
  if (import.meta.env.SSR) return;
  if (location.pathname.startsWith('/admin')) return;

  /* ---- Google Analytics 4 (id is set from the admin panel, no rebuild) ---- */
  fetch('/api/public-config')
    .then((r) => r.json())
    .then((cfg) => {
      const id = cfg?.ga4Id;
      if (!id || !/^G-[A-Z0-9]+$/i.test(id)) return;
      if (document.querySelector('script[data-ga4]')) return;
      const s = document.createElement('script');
      s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
      s.async = true;
      s.dataset.ga4 = id;
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtag() { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', id, { anonymize_ip: true });
    })
    .catch(() => {});

  /* ---- privacy-friendly, cookieless visit beacon (feeds /admin stats) ---- */
  const utm = new URLSearchParams(location.search).get('utm_source') || '';
  const payload = JSON.stringify({
    path: location.pathname,
    ref: document.referrer || '',
    lang: lang.value,
    utm,
    screen: window.innerWidth < 640 ? 's' : window.innerWidth < 1024 ? 'm' : 'l',
  });
  try {
    if (navigator.sendBeacon) navigator.sendBeacon('/api/collect', new Blob([payload], { type: 'application/json' }));
    else fetch('/api/collect', { method: 'POST', body: payload, keepalive: true });
  } catch { /* stats are best-effort */ }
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
