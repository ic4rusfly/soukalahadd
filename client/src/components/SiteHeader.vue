<script setup>
import { ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useI18n } from '../composables/useI18n.js';
import { useTheme } from '../composables/useTheme.js';
import LangSwitcher from './LangSwitcher.vue';
import ZelligeMark from './ZelligeMark.vue';

const { t, lang } = useI18n();
const route = useRoute();
const open = ref(false);
const { theme, toggle: toggleTheme } = useTheme();

watch(
  () => route.fullPath,
  () => {
    open.value = false;
  },
);

const links = [
  { to: '/visit', key: 'nav.visit', name: 'visit' },
  { to: '/news', key: 'news.nav', name: 'news' },
  { to: '/finds', key: 'nav.finds', name: 'finds' },
  { to: '/explore', key: 'nav.explore', name: 'explore' },
  { to: '/notes', key: 'nav.notes', name: 'notes' },
];
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <RouterLink class="brand" :to="`/${lang}`" :aria-label="t('brand.aria')">
        <span class="brand-mark" aria-hidden="true">
          <ZelligeMark :size="40" />
        </span>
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
        <div class="nav-links">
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
        </div>
        <div class="header-actions">
          <RouterLink class="btn btn-small nav-cta" :to="`/${lang}/map`">
            {{ t('nav.cta') }}
          </RouterLink>
          <LangSwitcher />
          <button
            class="theme-toggle"
            type="button"
            :aria-label="t('nav.theme')"
            :title="t('nav.theme')"
            @click="toggleTheme"
          >
            <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
            </svg>
            <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          </button>
        </div>
      </nav>
    </div>
  </header>
</template>
