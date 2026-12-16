<script setup>
/**
 * Souk Al Ahed Map — the integrated market map page.
 *
 * The recovered SoukMap client (in /soukmap, served at /app) runs embedded
 * inside the site's own chrome — same header, same footer, this page is
 * prerendered like every other page. Deep links are forwarded to the app
 * (?place=…&from=…&panel=…&q=…&category=… — the app's own itinerary flow:
 * choose where you are (tap the map, my location or a gate) and where you
 * want to go, and it draws the walking route, in 2D and in 3D).
 */
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useI18n } from '../composables/useI18n.js';
import { useSeo, breadcrumbJsonld, crumbs } from '../composables/useSeo.js';

const { t, lang } = useI18n();
const route = useRoute();
const src = ref('/app');

useSeo({
  title: t('map.title'),
  description: t('map.description'),
  path: `/${lang.value}/map`,
  jsonld: [
    breadcrumbJsonld(crumbs(lang.value, t, [{ name: t('nav.map'), path: `/${lang.value}/map` }])),
  ],
});

onMounted(() => {
  // The map app reads this key on boot — follow the site's language when it
  // is one the app speaks (en/fr/ar), otherwise the app falls back to en.
  try {
    localStorage.setItem('soukmap-lang', ['en', 'fr', 'ar'].includes(lang.value) ? lang.value : 'en');
  } catch {
    /* private mode — the app falls back to the browser language */
  }
  const forward = ['place', 'from', 'panel', 'q', 'category'];
  const qs = forward
    .filter((k) => route.query[k])
    .map((k) => `${k}=${encodeURIComponent(String(route.query[k]))}`)
    .join('&');
  src.value = '/app' + (qs ? `?${qs}` : '');
});
</script>

<template>
  <div class="map-embed">
    <iframe :src="src" :title="t('nav.map')" allow="geolocation" />
  </div>
</template>
