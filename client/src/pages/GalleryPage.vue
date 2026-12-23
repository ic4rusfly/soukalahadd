<script setup>
/**
 * Visual gallery — full-bleed showcase of the generated illustrations and the
 * two license-verified photographs. Masonry via CSS columns; lazy-loaded.
 */
import { useI18n } from '../composables/useI18n.js';
import { useSeo, breadcrumbJsonld, crumbs } from '../composables/useSeo.js';

const { t, lang } = useI18n();

useSeo({
  title: `${t('gallery.title')} · Souk El Had, Agadir`,
  description: t('gallery.description'),
  path: `/${lang.value}/gallery`,
  jsonld: [
    breadcrumbJsonld(crumbs(lang.value, t, [{ name: t('gallery.title'), path: `/${lang.value}/gallery` }])),
  ],
});

/** file → caption i18n key. Two license-verified photos are credited inline. */
const items = [
  { file: 'anime-souk-aerial.jpg', key: 'soukAerial' },
  { file: 'anime-map-guide.jpg', key: 'mapGuide' },
  { file: 'anime-gates.jpg', key: 'gates' },
  { file: 'anime-bargain.jpg', key: 'bargain' },
  { file: 'anime-spices.jpg', key: 'spices' },
  { file: 'anime-route.jpg', key: 'route' },
  { file: 'anime-argan.jpg', key: 'argan' },
  { file: 'argan-goats.jpg', key: 'arganGoats', credit: 'Marco Arcangeli, CC BY 2.0' },
  { file: 'anime-fishing-port.jpg', key: 'port' },
  { file: 'anime-oufella.jpg', key: 'oufella' },
  { file: 'agadir-1960-quake.jpg', key: 'quake', credit: 'Universal newsreel, public domain' },
  { file: 'anime-agadir-rebuild.jpg', key: 'rebuild' },
  { file: 'anime-green-march.jpg', key: 'greenMarch' },
  { file: 'anime-beach.jpg', key: 'beach' },
  { file: 'anime-surf.jpg', key: 'surf' },
  { file: 'anime-taroudant.jpg', key: 'taroudant' },
  { file: 'anime-paradise-valley.jpg', key: 'valley' },
  { file: 'anime-silver.jpg', key: 'silver' },
  { file: 'anime-family.jpg', key: 'family' },
];
</script>

<template>
  <main class="container page">
    <header class="page-head">
      <h1>{{ t('gallery.title') }}</h1>
      <p class="lede">{{ t('gallery.intro') }}</p>
      <p class="gallery-note">{{ t('gallery.note') }}</p>
    </header>

    <div class="gallery-grid">
      <figure v-for="it in items" :key="it.file" class="gallery-item">
        <img
          :src="`/assets/publications/${it.file}`"
          :alt="t(`gallery.caption.${it.key}`)"
          loading="lazy"
          decoding="async"
        />
        <figcaption>
          {{ t(`gallery.caption.${it.key}`) }}
          <small v-if="it.credit">{{ it.credit }}</small>
        </figcaption>
      </figure>
    </div>

    <p class="page-cta">
      <RouterLink class="btn btn-accent" :to="`/${lang}/map`">{{ t('nav.cta') }}</RouterLink>
      <RouterLink class="btn btn-secondary" :to="`/${lang}/news`">{{ t('news.nav') }}</RouterLink>
    </p>
  </main>
</template>
