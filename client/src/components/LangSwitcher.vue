<script setup>
import { LANGS, dirOf } from '../i18n/index.js';
import { useI18n } from '../composables/useI18n.js';
import { useRoute, useRouter } from 'vue-router';
import { langPath } from '../composables/useSeo.js';

const { t, lang } = useI18n();
const route = useRoute();
const router = useRouter();

function switchTo(code) {
  if (code === lang.value) return;
  try {
    localStorage.setItem('souk.lang', code);
  } catch {
    /* ignore */
  }
  router.push(langPath(route.fullPath.split(/[?#]/)[0], code));
}
</script>

<template>
  <details class="lang-switch" @click.stop>
    <summary class="lang-summary" :aria-label="t('nav.language')">
      <span aria-hidden="true">🌐</span>
      <span class="lang-current">{{ (LANGS.find((l) => l.code === lang) || {}).label }}</span>
    </summary>
    <ul class="lang-menu" role="list">
      <li v-for="l in LANGS" :key="l.code">
        <button
          type="button"
          class="lang-option"
          :class="{ active: l.code === lang }"
          :lang="l.code"
          :dir="dirOf(l.code)"
          :aria-current="l.code === lang ? 'true' : undefined"
          @click="switchTo(l.code)"
        >
          {{ l.label }}
        </button>
      </li>
    </ul>
  </details>
</template>
