/**
 * SSR entry used by scripts/prerender.mjs.
 * Renders one URL → { html, head, lang, dir, status }.
 */
import { renderToString } from 'vue/server-renderer';
import { createSSRApp } from 'vue';
import App from './App.vue';
import { createAppRouter } from './router/index.js';
import { createI18n, isLang, dirOf, DEFAULT_LANG } from './i18n/index.js';
import { setSeoCollector, headTags, OG_LOCALE } from './composables/useSeo.js';

export async function render(url) {
  const path = String(url).split(/[?#]/)[0];
  const segments = path.split('/');
  const lang = isLang(segments[1]) ? segments[1] : DEFAULT_LANG;

  const router = createAppRouter();
  let status = 200;
  router.afterEach((to) => {
    if (to.name === 'notfound' || to.name === 'wild') status = 404;
  });

  await router.push(path);
  await router.isReady();

  // Component setups run inside renderToString — collect their SEO calls.
  let seo = null;
  setSeoCollector((opts) => {
    seo = opts;
  });

  // Root-level fallback i18n (App.vue provides the reactive one).
  const i18n = createI18n({ value: lang });

  const app = createSSRApp(App);
  app.provide('i18n', i18n);
  app.use(router);

  let html = '';
  try {
    html = await renderToString(app);
  } finally {
    setSeoCollector(null);
  }

  const head = headTags({
    title: seo?.title || 'Souk El Had · Agadir',
    description: seo?.description || '',
    path: seo?.path || `/${lang}`,
    type: seo?.type,
    image: seo?.image,
    alternateLangs: seo?.alternateLangs,
    jsonld: seo?.jsonld,
    noindex: seo?.noindex,
    ogLocale: seo?.ogLocale || OG_LOCALE[lang],
  });

  return { html, head, lang, dir: dirOf(lang), status };
}
