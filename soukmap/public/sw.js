/* Souk Al Ahed Map service worker. Hand-written: no build step, no dependencies.
 *
 * Goal: after one successful visit the map opens and works inside the souk with
 * no connection, and a new deployment is picked up on the next online visit
 * without anyone clearing anything.
 *
 *   Page (/)                     network first, 3 s, then the shell on file
 *   /_next/static/**             cache first (file names carry a content hash)
 *   /d/** /data/** /icons/** …   stale-while-revalidate: shown from the cache at
 *                                once, refreshed for the next visit. A data URL
 *                                that names its version (?v=…) never changes and
 *                                is cache first, like a hashed chunk.
 *   everything else              not touched (YouTube, other origins, RSC, POST)
 *
 * THE RULE FOR OLD FILES
 * A page shell (the HTML of "/") lists the hashed chunks it needs. A shell
 * without its chunks is a blank page, so nothing a usable shell needs is ever
 * deleted on `activate`, on a version bump, or when a newer shell arrives.
 * There are two shell slots:
 *   READY  the last shell a page proved complete: it loaded, finished loading
 *          its lazy views, then sent its list of files ("soukmap:loaded",
 *          final) and every one of them is on file.
 *   FRESH  a newer shell from the network that no page has confirmed yet.
 * Online, the network shell is served and FRESH is replaced. Offline (or after
 * 3 s on a bad connection) READY is served, with the chunks it was confirmed
 * with. FRESH becomes READY only when a page that ran it reports back; only
 * then are chunks that page did not use removed, and caches left by an older
 * version of this file dropped. If the report never comes (visitor left, went
 * offline mid-load), READY and its chunks simply stay.
 *
 * Bump VERSION only to start from clean caches. Old ones are still read until
 * the new ones hold a READY shell.
 */
const VERSION = 'v1';
const PREFIX = 'soukmap-';
const SHELL = `${PREFIX}shell-${VERSION}`;
const STATIC = `${PREFIX}static-${VERSION}`;
const DATA = `${PREFIX}data-${VERSION}`;
const CURRENT = [SHELL, STATIC, DATA];

const ORIGIN = self.location.origin;
const READY = `${ORIGIN}/__shell/ready`;
const FRESH = `${ORIGIN}/__shell/fresh`;
const SWEEP = `${ORIGIN}/__shell/sweep`; // marker: unused chunks still to remove

const SHELL_TIMEOUT = 3000;
const DATA_LIMIT = 60;
const STATIC_LIMIT = 150;
const REPORT_LIMIT = 400;

const isStatic = url => url.pathname.startsWith('/_next/static/');
const isData = url => /^\/(d|data|icons)\//.test(url.pathname) || /^\/(manifest\.webmanifest|favicon\.ico|icon\.svg|apple-icon\.png)$/.test(url.pathname);
const isHtml = response => (response.headers.get('content-type') || '').includes('text/html');
// Only complete, same-origin, final answers go on file: no errors, no partial
// (206) bodies, no opaque or redirected responses.
const storable = response => Boolean(response) && response.status === 200 && response.type === 'basic' && !response.redirected;
const quiet = promise => promise.catch(() => undefined);

async function put(cache, key, response) {
  try { await cache.put(key, response); return true; } catch { return false; } // quota, Vary: *
}
// Cache keys come back oldest first.
async function trim(cache, limit) {
  const keys = await cache.keys();
  for (const key of keys.slice(0, Math.max(0, keys.length - limit))) await cache.delete(key);
}
async function dropOldCaches() {
  for (const name of await caches.keys()) if (name.startsWith(PREFIX) && !CURRENT.includes(name)) await caches.delete(name);
}
// The hashed files a shell asks for, as absolute URLs.
function chunksOf(html) {
  const found = new Set();
  for (const match of html.matchAll(/["'(=]\s*((?:https?:\/\/[^"'()\s\\<>]+)?\/_next\/static\/[^"'()\s\\<>]+)/g)) {
    try { const url = new URL(match[1], ORIGIN); if (url.origin === ORIGIN) found.add(url.href); } catch { /* not a URL */ }
  }
  return [...found];
}

self.addEventListener('install', () => { self.skipWaiting(); });

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    // See THE RULE: an older version's caches go only once this one can stand alone.
    if (await (await caches.open(SHELL)).match(READY)) await dropOldCaches();
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== ORIGIN) return;
  if (url.pathname === '/sw.js' || request.headers.has('range')) return;
  if (isStatic(url)) event.respondWith(cacheFirst(request, event, STATIC));
  else if (isData(url)) event.respondWith(url.searchParams.has('v') ? cacheFirst(request, event, DATA, DATA_LIMIT) : staleWhileRevalidate(request, event));
  else if (request.mode === 'navigate') event.respondWith(url.pathname === '/' ? page(request, event) : otherPage(request));
});

// Any query string gets the same shell: the app reads ?place=…&from=… itself.
async function shellOnFile() {
  const cache = await caches.open(SHELL);
  return (await cache.match(READY)) || (await cache.match(FRESH)) || (await caches.match(READY)) || (await caches.match(FRESH));
}
async function keepShell(response) {
  const cache = await caches.open(SHELL), ready = await cache.match(READY);
  const chunks = chunksOf(await response.clone().text()).sort().join('\n');
  // Same chunks as the confirmed shell: it is the same build, refresh it in place.
  const sameBuild = ready && chunks === chunksOf(await ready.text()).sort().join('\n');
  await put(cache, sameBuild ? READY : FRESH, response);
  if (sameBuild) await cache.delete(FRESH); // e.g. a deployment that was rolled back
}
function page(request, event) {
  const network = fetch(request);
  // Registered before any await so the worker stays alive until the shell is
  // stored, even when the visitor was already answered from the cache.
  event.waitUntil(quiet(network.then(response => storable(response) && isHtml(response) ? keepShell(response.clone()) : undefined)));
  return (async () => {
    const onFile = await shellOnFile();
    if (!onFile) return network;
    const timer = new Promise(resolve => setTimeout(resolve, SHELL_TIMEOUT, null));
    const response = await Promise.race([network.catch(() => null), timer]);
    return response && response.status < 500 ? response : onFile;
  })();
}
// Offline on an address the app does not know: go to the map rather than an error page.
async function otherPage(request) {
  try { return await fetch(request); } catch (error) {
    if (await shellOnFile()) return Response.redirect('/', 302);
    throw error;
  }
}

// For files whose address changes whenever their content does.
async function cacheFirst(request, event, name, limit) {
  const cache = await caches.open(name);
  const hit = (await cache.match(request)) || (await caches.match(request));
  if (hit) return hit;
  const response = await fetch(request);
  if (storable(response)) event.waitUntil(put(cache, request, response.clone()).then(stored => (stored && limit ? trim(cache, limit) : undefined)));
  return response;
}

async function staleWhileRevalidate(request, event) {
  const cache = await caches.open(DATA);
  const hit = (await cache.match(request)) || (await caches.match(request));
  const refresh = fetch(request).then(async response => {
    if (storable(response) && await put(cache, request, response.clone())) await trim(cache, DATA_LIMIT);
    return response;
  });
  if (!hit) return refresh;
  event.waitUntil(quiet(refresh));
  return hit;
}

// The page reports what it loaded: { type: 'soukmap:loaded', urls, seen, final, warmed }.
//   urls    same-origin files it fetched (resource timing + script/link tags)
//   seen    every /_next/static file named in its document
//   final   false for the early report sent as soon as the page has loaded (files
//           are stored, nothing is promoted); true once it has settled
//   warmed  true when both lazy views (2D and 3D) were loaded too
// The first visit needs this: the page loaded before this worker controlled it,
// so nothing went through `fetch` above.
self.addEventListener('message', event => {
  const data = event.data;
  if (!data || data.type !== 'soukmap:loaded') return;
  event.waitUntil(quiet(confirmLoad(data).then(result => { if (event.source) event.source.postMessage({ type: 'soukmap:offline', ...result }); })));
});

function sameOrigin(list) {
  const out = new Set();
  for (const item of Array.isArray(list) ? list.slice(0, REPORT_LIMIT) : []) {
    try { const url = new URL(String(item), ORIGIN); if (url.origin === ORIGIN) out.add(url.href); } catch { /* skip */ }
  }
  return out;
}

async function confirmLoad(report) {
  const loaded = sameOrigin(report.urls), inPage = sameOrigin(report.seen);
  const [shells, assets, data] = await Promise.all([SHELL, STATIC, DATA].map(name => caches.open(name)));

  // 1. Put on file whatever the page has that this version's caches lack.
  //    `missing` = wanted but not stored (network or server trouble, storage full).
  //    A file the server says does not exist was not used by the page either.
  const missing = [];
  await Promise.all([...loaded].map(async href => {
    const url = new URL(href), cache = isStatic(url) ? assets : isData(url) ? data : null;
    if (!cache || await cache.match(href)) return;
    try {
      const response = (await caches.match(href)) || (await fetch(href));
      if (storable(response) ? !await put(cache, href, response) : response.status >= 500) missing.push(href);
    } catch { missing.push(href); }
  }));

  // 2. Which shell is this page running? The one whose chunks are all in its document.
  const ranBy = async response => {
    if (!response) return false;
    const chunks = chunksOf(await response.clone().text());
    return chunks.length > 0 && chunks.every(href => inPage.has(href));
  };
  // FRESH is asked first: when it matches, this page proved the newer build.
  let shell = 'none', fresh = await shells.match(FRESH);
  const ready = await shells.match(READY);
  if (!await ranBy(fresh) && !await ranBy(ready)) {
    // Neither is this page's shell (first visit: it loaded before this worker): fetch it once.
    try {
      const response = await fetch('/');
      if (storable(response) && isHtml(response) && await put(shells, FRESH, response)) fresh = await shells.match(FRESH);
    } catch { /* offline: the next visit tries again */ }
  }
  if (await ranBy(fresh)) {
    if (missing.length || report.final !== true) shell = 'fresh';
    else if (await put(shells, READY, fresh)) {
      await shells.delete(FRESH);
      await put(shells, SWEEP, new Response('1'));
      shell = 'ready';
    }
  } else if (await ranBy(ready)) shell = 'ready';

  // 3. After a new shell took over, remove the chunks this page did not use.
  //    Wait for a page that also loaded the lazy views, unless the cache is
  //    growing past its limit.
  if (shell === 'ready' && !missing.length && await shells.match(SWEEP)) {
    const keys = await assets.keys();
    if (report.warmed === true || keys.length > STATIC_LIMIT) {
      for (const key of keys) if (!loaded.has(key.url)) await assets.delete(key);
      await shells.delete(SWEEP);
      await dropOldCaches();
    }
  }
  return { ready: shell === 'ready' && !missing.length, shell, missing };
}
