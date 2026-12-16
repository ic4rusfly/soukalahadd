<script setup>
import { ref } from 'vue';
import { useI18n } from '../composables/useI18n.js';
import { useSeo, breadcrumbJsonld, crumbs } from '../composables/useSeo.js';

const { t, lang, tlist } = useI18n();

useSeo({
  title: `${t('nav.notes')} · Souk El Had, Agadir`,
  description: t('meta.fieldDescription'),
  path: `/${lang.value}/notes`,
  jsonld: [
    breadcrumbJsonld(crumbs(lang.value, t, [{ name: t('nav.notes'), path: `/${lang.value}/notes` }])),
  ],
});

const phrases = tlist('phrases');
const tips = [
  { title: 'route.arriveTitle', body: 'route.arriveText', icon: '🧭' },
  { title: 'route.wanderTitle', body: 'route.wanderText', icon: '👀' },
  { title: 'route.pauseTitle', body: 'route.pauseText', icon: '💧' },
  { title: 'route.returnTitle', body: 'route.returnText', icon: '↩️' },
];

const toast = ref('');
async function copyPhrase(p) {
  const text = `${p.arabic} — ${p.latin} (${p.meaning})`;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    /* clipboard unavailable */
  }
  toast.value = t('phrases.copied');
  setTimeout(() => (toast.value = ''), 2000);
}
</script>

<template>
  <div>
    <header class="page-head">
      <div class="container">
        <p class="kicker">{{ t('field.kicker') }}</p>
        <h1>{{ t('field.title') }}</h1>
        <p class="lede">{{ t('meta.fieldDescription') }}</p>
      </div>
    </header>

    <section class="section">
      <div class="container">
        <div class="grid grid-2">
          <div v-for="tip in tips" :key="tip.title" class="card">
            <span class="card-icon" aria-hidden="true">{{ tip.icon }}</span>
            <h3>{{ t(tip.title) }}</h3>
            <p>{{ t(tip.body) }}</p>
          </div>
        </div>
        <div class="callout">
          <strong>💡 {{ t('route.gateReturn', { n: 1 }) }}</strong>
        </div>
      </div>
    </section>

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
            <button
              type="button"
              class="copy-btn"
              :aria-label="t('phrases.copyAria')"
              @click="copyPhrase(p)"
            >
              📋
            </button>
          </div>
        </div>
      </div>
    </section>

    <div v-if="toast" class="toast" role="status">{{ toast }}</div>
  </div>
</template>
