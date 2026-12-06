<script setup>
import { useI18n } from '../composables/useI18n.js';
import { useSeo } from '../composables/useSeo.js';

const { t, lang } = useI18n();

useSeo({
  title: `${t('misc.notFound')} · Souk El Had`,
  description: t('misc.notFoundText'),
  path: `/${lang.value}/404`,
  noindex: true,
});
</script>

<template>
  <div class="container section empty-state">
    <div style="font-size: 4rem" aria-hidden="true">🧭</div>
    <h1>{{ t('misc.notFound') }}</h1>
    <p class="lede" style="margin-inline: auto">{{ t('misc.notFoundText') }}</p>
    <div style="display: flex; gap: 0.8rem; justify-content: center; flex-wrap: wrap; margin-top: 1.5rem">
      <RouterLink class="btn" :to="`/${lang}`">{{ t('misc.backHome') }}</RouterLink>
      <RouterLink class="btn btn-secondary" :to="`/${lang}/map`">{{ t('misc.viewMap') }}</RouterLink>
      <RouterLink class="btn btn-secondary" :to="`/${lang}/route`">{{ t('misc.planRoute') }}</RouterLink>
    </div>
  </div>
</template>
