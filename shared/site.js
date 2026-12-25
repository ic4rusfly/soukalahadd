/**
 * Site structure shared by the router, prerenderer and sitemap generator.
 * Plain JS — importable from Node and the browser bundle alike.
 */
export const PAGE_LANG_CODES = ['en','fr','ar','es','de','it','pt','ru','zh','ja','ko','fa','tr','nl','hi'];

/** Canonical production origin — single source of truth for SEO/GEO. */
export const SITE_URL = 'https://soukelahad.com';

/** Static guide paths (relative to the language prefix). */
export const STATIC_PATHS = [
  '',
  '/map',
  '/news',
  '/visit',
  '/finds',
  '/explore',
  '/notes',
  '/gallery',
  '/pocket-guide',
  '/history',
  '/culture',
  '/agriculture',
  '/nearby',
  '/faq',
  '/privacy',
  '/terms',
  '/contact',
];

/** Languages that carry markdown guides. */
export const ARTICLE_LANG_CODES = ['en', 'fr', 'ar'];
