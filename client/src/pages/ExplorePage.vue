<script setup>
import { computed } from 'vue';
import { useI18n } from '../composables/useI18n.js';
import { useSeo, breadcrumbJsonld, crumbs } from '../composables/useSeo.js';
import { articleIndex, articleLangs } from '../lib/articles.js';
import { ARTICLE_LANGS } from '../config.js';

const { t, lang } = useI18n();

useSeo({
  title: `${t('nav.explore')} · Souk El Had, Agadir`,
  description: t('meta.exploreDescription'),
  path: `/${lang.value}/explore`,
  jsonld: [
    breadcrumbJsonld(crumbs(lang.value, t, [{ name: t('nav.explore'), path: `/${lang.value}/explore` }])),
  ],
});

const topics = [
  { to: 'history', icon: '🏛️', title: 'page.history.metaTitle', desc: 'page.history.description' },
  { to: 'culture', icon: '🎵', title: 'topic.cultureTitle', desc: 'page.culture.description' },
  { to: 'agriculture', icon: '🌿', title: 'topic.agricultureTitle', desc: 'page.agriculture.description' },
  { to: 'nearby', icon: '🌊', title: 'topic.nearbyTitle', desc: 'page.nearby.description' },
];

// Guides exist in en/fr/ar; other languages link through to English.
const listLang = ARTICLE_LANGS.includes(lang.value) ? lang.value : 'en';
const entries = computed(() => articleIndex(listLang));
const hasLocalCopy = computed(() => ARTICLE_LANGS.includes(lang.value));

function routeFor(entry) {
  return `/${listLang}/${entry.category}/${entry.slug}`;
}
</script>

<template>
  <div>
    <header class="page-head">
      <div class="container">
        <p class="kicker">{{ t('more.kicker') }}</p>
        <h1>{{ t('nav.explore') }}</h1>
        <p class="lede">{{ t('meta.exploreDescription') }}</p>
      </div>
    </header>

    <section class="section">
      <div class="container">
        <header class="section-head">
          <h2>{{ t('more.title') }}</h2>
          <p class="lede">{{ t('more.intro') }}</p>
        </header>
        <div class="grid grid-2" role="list">
          <RouterLink
            v-for="topic in topics"
            :key="topic.to"
            class="card card-link"
            :to="`/${lang}/${topic.to}`"
            role="listitem"
          >
            <span class="card-icon" aria-hidden="true">{{ topic.icon }}</span>
            <h3>{{ t(topic.title) }}</h3>
            <p>{{ t(topic.desc) }}</p>
          </RouterLink>
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <header class="section-head">
          <h2>{{ t('misc.exploreTitle') }}</h2>
          <p v-if="!hasLocalCopy" class="lang-note">{{ t('misc.enOnly') }}</p>
        </header>
        <div class="grid grid-3">
          <RouterLink
            v-for="e in entries"
            :key="e.lang + e.slug"
            class="card card-link article-card"
            :to="routeFor(e)"
          >
            <div class="meta">
              <span class="badge">{{ e.category }}</span>
              <span>{{ t('misc.minRead', { d: e.minutes }) }}</span>
              <span>{{ e.published }}</span>
            </div>
            <h3>{{ e.title }}</h3>
            <p>{{ e.description }}</p>
            <strong>{{ t('misc.read') }} →</strong>
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>
