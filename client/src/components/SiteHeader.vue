<script setup>
import { ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useI18n } from '../composables/useI18n.js';
import LangSwitcher from './LangSwitcher.vue';

const { t, lang } = useI18n();
const route = useRoute();
const open = ref(false);

watch(
  () => route.fullPath,
  () => {
    open.value = false;
  },
);

const links = [
  { to: '/visit', key: 'nav.visit', name: 'visit' },
  { to: '/route', key: 'nav.planner', name: 'route' },
  { to: '/finds', key: 'nav.finds', name: 'finds' },
  { to: '/explore', key: 'nav.explore', name: 'explore' },
  { to: '/notes', key: 'nav.notes', name: 'notes' },
];
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <RouterLink class="brand" :to="`/${lang}`" :aria-label="t('brand.aria')">
        <span class="brand-mark" aria-hidden="true">🧺</span>
        <span class="brand-text">
          <strong>Souk El Had</strong>
          <small>{{ t('brand.tagline') }}</small>
        </span>
      </RouterLink>

      <button
        class="nav-toggle"
        type="button"
        :aria-expanded="open"
        aria-controls="site-nav"
        @click="open = !open"
      >
        <span class="nav-toggle-bars" aria-hidden="true"><i /><i /><i /></span>
        <span class="sr-only">{{ open ? t('nav.close') : t('nav.open') }}</span>
      </button>

      <nav id="site-nav" class="site-nav" :class="{ open }" :aria-label="t('nav.mainAria')">
        <RouterLink
          v-for="l in links"
          :key="l.name"
          :to="`/${lang}${l.to}`"
          class="nav-link"
        >
          {{ t(l.key) }}
        </RouterLink>
        <!-- the map app lives outside the SPA router — plain anchor -->
        <a :href="`/${lang}/map`" class="nav-link">{{ t('nav.map') }}</a>
        <RouterLink class="btn btn-small nav-cta" :to="`/${lang}/route`">
          {{ t('nav.cta') }}
        </RouterLink>
        <LangSwitcher />
      </nav>
    </div>
  </header>
</template>
