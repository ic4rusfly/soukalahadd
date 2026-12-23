<script setup>
/**
 * News & publications — Agadir city news, history, culture, agriculture.
 * Seed posts are prerendered for SEO (sync import); admin-created posts
 * arrive through /api/publications and are merged in on the client.
 */
import { ref, onMounted, computed } from 'vue';
import { useI18n } from '../composables/useI18n.js';
import { useSeo, breadcrumbJsonld, crumbs } from '../composables/useSeo.js';
import seedPubs from '../data/publications.json';

const { t, lang } = useI18n();

useSeo({
  title: t('news.title'),
  description: t('news.description'),
  path: `/${lang.value}/news`,
  jsonld: [breadcrumbJsonld(crumbs(lang.value, t, [{ name: t('news.title'), path: `/${lang.value}/news` }]))],
});

const extra = ref([]);
onMounted(async () => {
  try {
    const res = await fetch('/api/publications');
    const data = await res.json();
    if (data.ok) {
      const known = new Set(seedPubs.map((p) => p.slug));
      extra.value = data.publications.filter((p) => !known.has(p.slug));
    }
  } catch { /* prerendered seed is enough */ }
});

const cardOf = (p) => ({
  slug: p.slug,
  title: p.title?.[lang.value] || p.title?.en || p.slug,
  excerpt: p.excerpt?.[lang.value] || p.excerpt?.en || '',
  cover: p.cover_image || null,
  category: p.category || 'news',
  date: (p.published_at || p.created_at || '').slice(0, 10),
});
const items = computed(() => [...extra.value.map(cardOf), ...seedPubs.map(cardOf)]);
</script>

<template>
  <div>
    <section class="page-hero">
      <div class="container">
        <p class="kicker">{{ t('news.kicker') }}</p>
        <h1>{{ t('news.title') }}</h1>
        <p class="lede">{{ t('news.intro') }}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="grid grid-3">
          <RouterLink
            v-for="p in items"
            :key="p.slug"
            class="card card-link news-card"
            :to="`/${lang}/news/${p.slug}`"
          >
            <img v-if="p.cover" class="news-thumb" :src="p.cover" alt="" loading="lazy" />
            <span class="card-icon" aria-hidden="true">📰</span>
            <span class="badge">{{ t(`news.cat.${p.category}`) }}</span>
            <h3>{{ p.title }}</h3>
            <p>{{ p.excerpt }}</p>
            <strong>{{ t('news.read') }} →</strong>
          </RouterLink>
        </div>
        <p v-if="!items.length" class="empty-state">{{ t('news.empty') }}</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.news-card .news-thumb {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: var(--radius);
  border: 1px solid var(--line);
  margin-bottom: 0.6rem;
}
.news-card h3 { margin-top: 0.4rem; }
.news-card .badge { display: inline-block; }
</style>
