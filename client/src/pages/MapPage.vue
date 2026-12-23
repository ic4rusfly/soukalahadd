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
 *
 * For visitors who are not in the souk yet, a floating button hands them
 * over to Google Maps directions straight to the market centre.
 */
import { ref, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useI18n } from '../composables/useI18n.js';
import { useSeo, breadcrumbJsonld, crumbs } from '../composables/useSeo.js';
import { MARKET } from '../config.js';

const { t, lang } = useI18n();
const route = useRoute();
const src = ref('/app');

const googleDir = `https://www.google.com/maps/dir/?api=1&destination=${MARKET.lat},${MARKET.lon}`;

useSeo({
  title: t('map.title'),
  description: t('map.description'),
  path: `/${lang.value}/map`,
  jsonld: [
    breadcrumbJsonld(crumbs(lang.value, t, [{ name: t('nav.map'), path: `/${lang.value}/map` }])),
  ],
});

function mapLang(l) {
  return ['en', 'fr', 'ar'].includes(l) ? l : 'en';
}

function bootMap() {
  // The map app reads this key on boot — follow the site's language when it
  // is one the app speaks (en/fr/ar), otherwise the app falls back to en.
  // The in-app language selector is hidden; the site is the single source.
  try {
    localStorage.setItem('soukmap-lang', mapLang(lang.value));
  } catch {
    /* private mode — the app falls back to the browser language */
  }
  const forward = ['place', 'from', 'panel', 'q', 'category'];
  const qs = forward
    .filter((k) => route.query[k])
    .map((k) => `${k}=${encodeURIComponent(String(route.query[k]))}`)
    .join('&');
  src.value = '/app' + (qs ? `?${qs}` : '');
}

onMounted(bootMap);

// Switching the site language while on the map page reloads the app so the
// UI language follows without leaving the page.
watch(lang, (l) => {
  src.value = '';
  requestAnimationFrame(() => {
    try {
      localStorage.setItem('soukmap-lang', mapLang(l));
    } catch { /* ignore */ }
    src.value = `/app?lang=${l}`;
  });
});
</script>

<template>
  <div class="map-embed">
    <iframe :src="src" :title="t('nav.map')" allow="geolocation" />
    <a
      class="map-google-cta"
      :href="googleDir"
      target="_blank"
      rel="noopener"
      :title="t('map.googleHint')"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
      </svg>
      <span>{{ t('map.googleCta') }}</span>
    </a>
  </div>
</template>
