<script setup>
/**
 * One publication (news / history / culture / agriculture post).
 * Seed posts are prerendered (sync import → SEO-safe); admin-created posts
 * fall back to the API and get fresh head tags once loaded.
 * Content falls back to English when a translation is missing.
 */
import { ref, computed } from 'vue';
import { useRoute } from 'vue-router';
import { useI18n } from '../composables/useI18n.js';
import { useSeo, breadcrumbJsonld, crumbs } from '../composables/useSeo.js';
import { renderMarkdown } from '../lib/tinymd.js';
import { PAGE_LANGS } from '../config.js';

import seedPubs from '../data/publications.json';

const { t, lang } = useI18n();
const route = useRoute();
const slug = String(route.params.slug || '');

const seedPub = seedPubs.find((p) => p.slug === slug) || null;
const pub = ref(seedPub);
const notFound = ref(!seedPub);

function setSeo(p, l) {
  const title = p.title?.[l] || p.title?.en || t('news.title');
  const excerpt = p.excerpt?.[l] || p.excerpt?.en || t('news.description');
  useSeo({
    title: `${title} · Souk El Had`,
    description: excerpt,
    path: `/${lang.value}/news/${slug}`,
    type: 'article',
    jsonld: [
      breadcrumbJsonld(crumbs(lang.value, t, [{ name: title, path: `/${lang.value}/news/${slug}` }])),
    ],
  });
}

const langContent = computed(() => {
  if (!pub.value) return null;
  const l = PAGE_LANGS.includes(lang.value) ? lang.value : 'en';
  return {
    title: pub.value.title?.[l] || pub.value.title?.en || '',
    excerpt: pub.value.excerpt?.[l] || pub.value.excerpt?.en || '',
    body: pub.value.body_md?.[l] || pub.value.body_md?.en || '',
    translated: !pub.value.body_md?.[l],
    published: (pub.value.published_at || pub.value.created_at || '').slice(0, 10),
  };
});

const html = computed(() => renderMarkdown(langContent.value?.body || ''));

// SEO for seed posts is available synchronously (prerender-safe).
if (seedPub) setSeo(seedPub, PAGE_LANGS.includes(lang.value) ? lang.value : 'en');
else {
  useSeo({ title: t('news.title'), description: t('news.description'), path: `/${lang.value}/news/${slug}` });
  fetch(`/api/publications/${encodeURIComponent(slug)}`)
    .then((r) => (r.ok ? r.json() : Promise.reject()))
    .then((data) => {
      if (data.ok && data.publication) {
        pub.value = data.publication;
        notFound.value = false;
        // client-side refresh of the head tags (applyClient runs again)
        setSeo(data.publication, PAGE_LANGS.includes(lang.value) ? lang.value : 'en');
      } else {
        notFound.value = true;
      }
    })
    .catch(() => (notFound.value = true));
}
</script>

<template>
  <div v-if="notFound" class="container section empty-state">
    <h1>{{ t('misc.notFound') }}</h1>
    <RouterLink class="btn btn-secondary" :to="`/${lang}/news`">{{ t('news.back') }}</RouterLink>
  </div>

  <article v-else-if="langContent" class="container section">
    <p class="kicker">{{ t(`news.cat.${pub.category || 'news'}`) }}</p>
    <h1>{{ langContent.title }}</h1>
    <p v-if="langContent.published" class="article-meta">{{ langContent.published }}</p>

    <figure v-if="pub.cover_image" class="news-cover">
      <img :src="pub.cover_image" :alt="langContent.title" loading="lazy" />
      <figcaption v-if="pub.cover_credit">{{ pub.cover_credit }}</figcaption>
    </figure>

    <p class="lede">{{ langContent.excerpt }}</p>

    <p v-if="langContent.translated" class="hero-footnote">{{ t('news.fallbackNote') }}</p>

    <!-- eslint-disable-next-line vue/no-v-html — markdown is escaped in tinymd -->
    <div class="prose article-body" v-html="html"></div>

    <div class="article-foot">
      <RouterLink class="btn btn-secondary" :to="`/${lang}/news`">← {{ t('news.back') }}</RouterLink>
      <RouterLink class="btn btn-accent" :to="`/${lang}/map`">{{ t('misc.planRoute') }}</RouterLink>
    </div>
  </article>

  <div v-else class="container section admin-loading">{{ t('admin.loading') }}</div>
</template>

<style scoped>
.article-meta { color: var(--ink-soft); font-size: 0.85rem; }
.news-cover { margin: 1.5rem 0; }
.news-cover img { width: 100%; border-radius: var(--radius-lg); border: 1px solid var(--line); }
.news-cover figcaption { font-size: 0.78rem; color: var(--ink-soft); margin-top: 0.4rem; }
.article-foot { display: flex; gap: 0.8rem; flex-wrap: wrap; margin-top: 1.6rem; }
</style>
