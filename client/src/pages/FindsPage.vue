<script setup>
import { computed } from 'vue';
import { useI18n } from '../composables/useI18n.js';
import { useSeo, breadcrumbJsonld, crumbs } from '../composables/useSeo.js';
import productsData from '../data/products.json';

const { t, lang, tlist } = useI18n();

useSeo({
  title: `${t('finds.title')} · Souk El Had`,
  description: t('meta.marketDescription'),
  path: `/${lang.value}/finds`,
  jsonld: [
    breadcrumbJsonld(crumbs(lang.value, t, [{ name: t('nav.finds'), path: `/${lang.value}/finds` }])),
  ],
});

const groups = computed(() => tlist('market'));
const products = computed(() => productsData.products || []);
</script>

<template>
  <div>
    <header class="page-head">
      <div class="container">
        <p class="kicker">{{ t('finds.kicker') }}</p>
        <h1>{{ t('finds.title') }}</h1>
        <p class="lede">{{ t('finds.intro') }}</p>
      </div>
    </header>

    <section class="section">
      <div class="container">
        <div class="grid grid-3">
          <div v-for="g in groups" :key="g.id" class="card">
            <span class="card-icon" aria-hidden="true">{{ g.icon }}</span>
            <h3>{{ g.title }}</h3>
            <p>{{ g.desc }}</p>
            <p class="hero-footnote">💡 {{ g.tip }}</p>
            <RouterLink class="btn btn-small btn-secondary" :to="`/${lang}/map`">
              {{ t('misc.viewMap') }} →
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <header class="section-head">
          <p class="kicker">{{ t('card.lookFor') }}</p>
          <h2>{{ t('misc.results') }} · {{ products.length }}</h2>
          <p class="lede">{{ t('page.souk.compare') }}</p>
        </header>
        <div class="products">
          <article v-for="p in products" :key="p.id" class="product">
            <span class="badge">{{ t(`cat.${p.cat}`) }}</span>
            <h3 style="margin-top: 0.5rem">{{ p.name[lang] || p.name.en }}</h3>
            <p>{{ p.desc[lang] || p.desc.en }}</p>
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.6rem">
              <span class="price">{{ p.price }} {{ productsData.products.currency }}</span>
              <RouterLink class="gate-link" :to="`/${lang}/route?gate=${p.gate}`">
                🚪 {{ p.gate }}
              </RouterLink>
            </div>
          </article>
        </div>
        <p class="hero-footnote" style="margin-top: 1rem">
          {{ t('page.souk.price') }}
        </p>
      </div>
    </section>
  </div>
</template>
