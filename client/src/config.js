/**
 * Site-wide constants shared by the app, SEO and the prerenderer.
 * SITE_URL is baked at build time (Vercel env `VITE_SITE_URL` overrides).
 */
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://soukalahadd.vercel.app').replace(/\/+$/, '');

/** Market centre (Souk El Had, Agadir) — geo/SEO constants. */
export const MARKET = Object.freeze({
  lat: 30.4128,
  lon: -9.5796,
  name: 'Souk El Had',
  city: 'Agadir',
  region: 'Souss-Massa',
  country: 'Morocco',
  countryCodes: ['MA', 'MA-13'],
});

/** Languages served with full static routes. */
export const PAGE_LANGS = ['en', 'fr', 'ar', 'es', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'fa', 'tr', 'nl', 'hi'];
/** Markdown guides exist in these languages only. */
export const ARTICLE_LANGS = ['en', 'fr', 'ar'];
