import { createRouter, createWebHistory, createMemoryHistory } from 'vue-router';
import { isLang, DEFAULT_LANG } from '../i18n/index.js';
import { STATIC_PATHS } from '~shared/site.js';
import { articleHtml, articleEntry } from '../lib/articles.js';

import GatewayPage from '../pages/GatewayPage.vue';
import HomePage from '../pages/HomePage.vue';
import MapPage from '../pages/MapPage.vue';
import VisitPage from '../pages/VisitPage.vue';
import FindsPage from '../pages/FindsPage.vue';
import ExplorePage from '../pages/ExplorePage.vue';
import NotesPage from '../pages/NotesPage.vue';
import GalleryPage from '../pages/GalleryPage.vue';
import PocketGuidePage from '../pages/PocketGuidePage.vue';
import TopicPage from '../pages/TopicPage.vue';
import FaqPage from '../pages/FaqPage.vue';
import PrivacyPage from '../pages/PrivacyPage.vue';
import TermsPage from '../pages/TermsPage.vue';
import ContactPage from '../pages/ContactPage.vue';
import ArticlePage from '../pages/ArticlePage.vue';
import NewsPage from '../pages/NewsPage.vue';
import NewsArticlePage from '../pages/NewsArticlePage.vue';
const AdminPage = () => import('../pages/AdminPage.vue');
import NotFoundPage from '../pages/NotFoundPage.vue';

const L = '(en|fr|ar|es|de|it|pt|ru|zh|ja|ko|fa|tr|nl|hi)';

export { STATIC_PATHS };

export function createAppRouter() {
  const router = createRouter({
    history: import.meta.env.SSR ? createMemoryHistory() : createWebHistory(),
    routes: [
      { path: '/', name: 'gateway', component: GatewayPage },
      // Admin panel — client-rendered only, never prerendered, noindex.
      { path: '/admin', name: 'admin', component: AdminPage, meta: { admin: true } },
      { path: `/:lang${L}`, name: 'home', component: HomePage },
      { path: `/:lang${L}/map`, name: 'map', component: MapPage },
      { path: `/:lang${L}/news`, name: 'news', component: NewsPage },
      { path: `/:lang${L}/news/:slug`, name: 'news-article', component: NewsArticlePage },
      { path: `/:lang${L}/visit`, name: 'visit', component: VisitPage },
      { path: `/:lang${L}/finds`, name: 'finds', component: FindsPage },
      { path: `/:lang${L}/explore`, name: 'explore', component: ExplorePage },
      { path: `/:lang${L}/notes`, name: 'notes', component: NotesPage },
      { path: `/:lang${L}/gallery`, name: 'gallery', component: GalleryPage },
      { path: `/:lang${L}/pocket-guide`, name: 'pocket-guide', component: PocketGuidePage },
      { path: `/:lang${L}/history`, name: 'history', component: TopicPage, meta: { topic: 'history' } },
      { path: `/:lang${L}/culture`, name: 'culture', component: TopicPage, meta: { topic: 'culture' } },
      { path: `/:lang${L}/agriculture`, name: 'agriculture', component: TopicPage, meta: { topic: 'agriculture' } },
      { path: `/:lang${L}/nearby`, name: 'nearby', component: TopicPage, meta: { topic: 'nearby' } },
      { path: `/:lang${L}/faq`, name: 'faq', component: FaqPage },
      { path: `/:lang${L}/privacy`, name: 'privacy', component: PrivacyPage },
      { path: `/:lang${L}/terms`, name: 'terms', component: TermsPage },
      { path: `/:lang${L}/contact`, name: 'contact', component: ContactPage },
      {
        path: `/:lang${L}/:category(visit|history)/:slug`,
        name: 'article',
        component: ArticlePage,
        async beforeEnter(to) {
          const { lang, category, slug } = to.params;
          const html = await articleHtml(lang, slug);
          if (html !== null) {
            const entry = articleEntry(lang, slug);
            // Canonical category lives in the frontmatter — redirect variants.
            if (entry && entry.category !== category) {
              return `/${lang}/${entry.category}/${slug}`;
            }
            return true;
          }
          // No copy in this language? Fall back to the English guide.
          const enEntry = articleEntry('en', slug);
          if (enEntry) return `/en/${enEntry.category}/${slug}`;
          return { name: 'notfound', params: to.params, replace: true };
        },
      },
      { path: `/:lang${L}/:rest(.*)*`, name: 'notfound', component: NotFoundPage },
      { path: '/:pathMatch(.*)*', name: 'wild', component: NotFoundPage },
    ],
    scrollBehavior(to, from, saved) {
      if (saved) return saved;
      if (to.hash) return { el: to.hash, top: 80 };
      return { top: 0 };
    },
  });

  router.beforeEach((to) => {
    // Canonical URLs have no trailing slash: /en/map/ → /en/map.
    const p = to.fullPath;
    if (p.length > 1 && p.endsWith('/')) {
      return { path: p.replace(/\/+$/, ''), query: to.query, hash: to.hash };
    }
    return true;
  });

  router.afterEach((to) => {
    // Remember the visitor's language choice (client only).
    if (import.meta.env.SSR) return;
    const lang = to.params.lang;
    if (isLang(lang)) {
      try {
        localStorage.setItem('souk.lang', lang);
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' || lang === 'fa' ? 'rtl' : 'ltr';
      } catch {
        /* private mode — fine */
      }
    }
  });

  return router;
}

/** Preferred language for the gateway redirect (localStorage → navigator → en). */
export function preferredLang() {
  if (import.meta.env.SSR) return DEFAULT_LANG;
  try {
    const saved = localStorage.getItem('souk.lang');
    if (isLang(saved)) return saved;
  } catch {
    /* ignore */
  }
  const nav = (navigator.languages || [navigator.language || ''])
    .map((x) => String(x).toLowerCase().slice(0, 2))
    .filter(Boolean);
  return nav.find((l) => isLang(l)) || DEFAULT_LANG;
}
