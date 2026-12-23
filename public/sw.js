/**
 * Souk El Had service worker — offline support for spotty tourist connectivity.
 *
 * Strategies:
 *  - navigations (HTML): network-first, cache fallback, then /offline.html
 *  - hashed build assets (/assets/*): cache-first (immutable)
 *  - images & fonts: stale-while-revalidate
 *  - the 3D map client (/app, /d/) and APIs: network only, never cached
 */
const VERSION = 'v1';
const STATIC_CACHE = `seh-static-${VERSION}`;
const PAGE_CACHE = `seh-pages-${VERSION}`;
const IMG_CACHE = `seh-img-${VERSION}`;

const PRECACHE = [
  '/offline.html',
  '/assets/images/favicon.svg',
  '/assets/images/pwa-icon-192.png',
  '/assets/images/pwa-icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => ![STATIC_CACHE, PAGE_CACHE, IMG_CACHE].includes(k))
          .map((k) => caches.delete(k)),
      ).then(() => self.clients.claim()),
    ),
  );
});

/** Never cache: APIs, the map app itself, tracking beacons. */
function bypass(url) {
  return (
    url.pathname.startsWith('/api/') ||
    url.pathname.startsWith('/app') ||
    url.pathname.startsWith('/d/') ||
    url.pathname.startsWith('/_next/') ||
    url.pathname === '/sw.js'
  );
}

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(request);
  if (hit) return hit;
  try {
    const res = await fetch(request);
    if (res && res.ok && res.type === 'basic') cache.put(request, res.clone());
    return res;
  } catch {
    return hit || Response.error();
  }
}

async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(request);
  const network = fetch(request)
    .then((res) => {
      if (res && res.ok && res.type === 'basic') cache.put(request, res.clone());
      return res;
    })
    .catch(() => null);
  return hit || (await network) || Response.error();
}

async function networkFirstHtml(request) {
  const cache = await caches.open(PAGE_CACHE);
  try {
    const res = await fetch(request);
    if (res && res.ok) cache.put(request, res.clone());
    return res;
  } catch {
    const hit = await cache.match(request, { ignoreSearch: true });
    if (hit) return hit;
    const offline = await caches.open(STATIC_CACHE).then((c) => c.match('/offline.html'));
    return offline || new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain' } });
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || bypass(url)) return;

  if (request.mode === 'navigate' || (request.headers.get('accept') || '').includes('text/html')) {
    event.respondWith(networkFirstHtml(request));
    return;
  }
  if (url.pathname.startsWith('/assets/')) {
    // hashed & immutable build output
    event.respondWith(cacheFirst(request, STATIC_CACHE));
    return;
  }
  if (/\.(png|jpe?g|webp|svg|gif|ico|woff2?|ttf|mp3)$/.test(url.pathname)) {
    event.respondWith(staleWhileRevalidate(request, IMG_CACHE));
  }
});
