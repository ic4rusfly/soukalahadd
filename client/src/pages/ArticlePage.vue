<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useI18n } from '../composables/useI18n.js';
import { useSeo, breadcrumbJsonld, crumbs, langPath } from '../composables/useSeo.js';
import { articleEntry, cachedArticleHtml, articleIndex, articleLangs } from '../lib/articles.js';
import { ARTICLE_LANGS } from '../config.js';
import AdSlot from '../components/AdSlot.vue';

const { t, lang } = useI18n();
const route = useRoute();

const slug = computed(() => route.params.slug);
const entry = computed(() => articleEntry(lang.value, slug.value));
const html = computed(() => cachedArticleHtml(lang.value, slug.value));
const availableLangs = computed(() => articleLangs(slug.value));

const path = computed(() => `/${lang.value}/${entry.value?.category || route.params.category}/${slug.value}`);

useSeo({
  title: `${entry.value?.title || t('nav.explore')} · Souk El Had, Agadir`,
  description: entry.value?.description || t('meta.exploreDescription'),
  path: path.value,
  type: 'article',
  alternateLangs: availableLangs.value,
  jsonld: [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: entry.value?.title,
      description: entry.value?.description,
      datePublished: entry.value?.published,
      inLanguage: lang.value,
      mainEntityOfPage: path.value,
      publisher: { '@type': 'Organization', name: 'Souk El Had guide' },
    },
    breadcrumbJsonld([
      ...crumbs(lang.value, t),
      { name: t('nav.explore'), path: `/${lang.value}/explore` },
      { name: entry.value?.title || '', path: path.value },
    ]),
  ],
});

const further = computed(() => {
  const list = articleIndex(ARTICLE_LANGS.includes(lang.value) ? lang.value : 'en');
  return list.filter((e) => e.slug !== slug.value && e.category === entry.value?.category).slice(0, 3);
});

const LANG_LABELS = { en: 'English', fr: 'Français', ar: 'العربية' };
</script>

<template>
  <div>
    <header class="page-head">
      <div class="container">
        <p class="kicker">
          <RouterLink :to="`/${lang}/explore`" style="text-decoration: none">
            {{ t('nav.explore') }}
          </RouterLink>
          · {{ entry?.category }}
        </p>
        <h1>{{ entry?.title }}</h1>
        <div class="article-card meta" style="color: var(--ink-soft); font-size: 0.9rem">
          <span>📅 {{ entry?.published }}</span>
          <span>📖 {{ t('misc.minRead', { d: entry?.minutes }) }}</span>
        </div>
        <p class="lede">{{ entry?.description }}</p>
      </div>
    </header>

    <div class="container">
    <article class="article-body prose" v-html="html" />
    <AdSlot label="article" />

    <div v-if="availableLangs.length < 6" class="lang-note">
      <strong>{{ t('misc.availableIn') }}:</strong>
      <template v-for="(l, i) in availableLangs" :key="l">
        <span v-if="i > 0"> · </span>
        <a :href="langPath(path, l)" :lang="l">{{ LANG_LABELS[l] || l }}</a>
      </template>
      <span v-if="availableLangs.length < 3"> — {{ t('misc.enOnly') }}</span>
    </div>

    <div v-if="further.length" style="margin-top: 2rem">
      <h2>{{ t('article.further') }}</h2>
      <div class="grid grid-3">
        <RouterLink
          v-for="e in further"
          :key="e.slug"
          class="card card-link article-card"
          :to="`/${lang}/${e.category}/${e.slug}`"
        >
          <div class="meta">
            <span class="badge">{{ e.category }}</span>
            <span>{{ t('misc.minRead', { d: e.minutes }) }}</span>
          </div>
          <h3>{{ e.title }}</h3>
        </RouterLink>
      </div>
    </div>

    <div class="article-foot">
      <RouterLink class="btn btn-secondary" :to="`/${lang}/explore`">
        ← {{ t('article.return') }}
      </RouterLink>
      <RouterLink class="btn btn-accent" :to="`/${lang}/map`">
        {{ t('misc.planRoute') }}
      </RouterLink>
    </div>
    </div>
  </div>
</template>
