# SoukMap (soukmap.com) - client-side source mirror

This folder holds every file that the website `https://soukmap.com/` sends to a
browser: HTML, CSS, JavaScript chunks, service worker, manifest, icons, data
files and media. Everything here was fetched from the public site on 2026-12-16.

## What is here and what is not

- Included: the complete client-side code and assets of the site.
- Not available: server-side code, the original TypeScript/React source, and
  source maps. The site is a Next.js production build (Turbopack) with minified
  chunks, and no `*.js.map` file is published (all return 404).
- The JavaScript here is the compiled, minified build. There are no readable
  `.tsx`/`.ts` source files on the public server.

## Directory map

```
index.html                         prerendered shell of "/" (15 KB)
_manifest.txt                      HTTP status, size, content type of each URL
sw.js                              hand-written service worker (cache logic)
manifest.webmanifest               PWA manifest (shortcuts: categories, gates, info)
robots.txt, sitemap.xml
favicon.ico, icon.svg, apple-icon.png
icons/                             PWA icons and shortcut icons
d/                                 runtime data only: c.bin + stalls.webp
                                   (reverse-engineering artifacts — _rendered.html,
                                   decode.mjs, *.decoded.json — were removed in the
                                   repo cleanup; recover them from git history)
_next/static/immutable/chunks/     all CSS and JS chunks (hash names are immutable)
_next/static/immutable/media/      Leaflet images referenced by the CSS
```

## Site structure (observed)

- Hosting: Next.js App Router on Vercel (`x-vercel-cache`), behind Cloudflare.
  Canonical URL in metadata: `https://soukmap.vercel.app`.
- The page `/` is one route. The map app is client-rendered
  (`BAILOUT_TO_CLIENT_SIDE_RENDERING` in the shell) and the body is filled after
  load. URL query parameters read by the app:
  `panel=categories|gates|info`, `category=<slug>`, `place=<id>`, `from=<gate>`,
  `q=<search text>`. No other page routes are linked or in `sitemap.xml`.
- Languages: English, French, Arabic (RTL for `ar`). The chosen language is saved
  in `localStorage` as `soukmap-lang`; the default comes from `navigator.languages`.
- Other localStorage keys seen in the code: `soukmap-entry`, `soukmap-visits`,
  `soukmap-install-later`, `soukmap-installed` (plus Next.js storage entries).
- Rendering: 2D map uses Leaflet (chunk `1s4lzqxjn--x3.js`, plus Leaflet CSS and
  the three `media/*.png` images); 3D view uses three.js (in the 655 KB chunk
  `2qcbv_1n5wfme.js`) and loads `/d/stalls.webp` as a texture.
- Service worker: `sw.js` caches the page shell (network first, 3 s timeout),
  hashed chunks (cache first), and `/d/`, `/data/`, `/icons/`, manifest and icons
  (stale-while-revalidate; cache first when the URL has `?v=`). The page posts a
  `soukmap:loaded` report back to the worker. It registers no precache list.
- External request seen while loading: Cloudflare Web Analytics beacon
  (`static.cloudflareinsights.com/beacon.min.js`). Not part of the site code.

## Chunk roles (from inspection; all minified)

| Chunk | Size | Role |
|---|---|---|
| `2qcbv_1n5wfme.js` | 655 KB | three.js and the 3D map view |
| `25u4mxc8fhwqs.js` | 235 KB | React / Next.js runtime |
| `1s4lzqxjn--x3.js` | 176 KB | Leaflet and 2D map helpers |
| `3qisnfbkl8c3v.js` | 162 KB | React / framework code |
| `0c0hxoamwjsbw.js` | 113 KB | legacy polyfills (`noModule` script) |
| `22ndbpjdldbr1.js` | 55 KB | main app component (state, panels, route planning UI) |
| `3omcm7y3hbp42.js` | 39 KB | map data module: decoder, embedded guide dataset, categories |
| `42-1ir1v4h_qz.js` | 31 KB | Header, LanguageProvider, SkipLink, Notice, Pwa, service worker registration |
| `2vbwgvf2eu3an.js`, `41pm4yi436i-f.js`, `2corl6wyj4669.js`, others | small | routing, metadata, loading and error boundaries |
| `06x1ga6uoe2_s.js`, `0id9ija3qlkxb.js`, `0dl7nu27j6uir.js` | 2 KB | map badge layout helpers |

## Data file `d/c.bin` (reverse engineered)

The app fetches `/d/c.bin?v=40fa650a91` and decodes it in
`3omcm7y3hbp42.js` (`fromBytes`). Format:

1. Length-keyed obfuscation: PRNG seed `0x6b1d93a7 ^ (len * 0x9e3779b1 mod 2^32)`
   (mulberry32), a keystream byte per input byte, a Fisher-Yates shuffle of the
   byte order, and a chained XOR with an initial byte.
2. Raw DEFLATE (a custom inflate is bundled in the same module).
3. UTF-8 JSON with delta-encoded coordinate arrays (`"~"` keys expand to
   `[lat/1e7, lng/1e7]` pairs).

Decoded result: an OSM FeatureCollection, 1,055 features
(727 Polygon, 239 LineString, 89 Point), `license: ODbL-1.0`,
`source: https://www.openstreetmap.org/copyright`, retrieved 2026-09-24.
(The working decoder `d/decode.mjs` and the two `*.decoded.json` outputs were
removed in the repo cleanup — recover from git history if needed.)

The same chunk embeds a second compressed dataset as a 5,956-character base64
string (keys `source, blockUses, traced, aisles, squares, toilets, landmarks,
access, yard, yardWall, cornerGate`). Its decoded form was previously kept as
`d/fallback-guide.decoded.json` (removed in the cleanup).

## Checks performed

- Headless Chrome (CDP) recorded network requests on `/`, `?panel=categories`,
  `?panel=gates`, `?panel=info`, `?category=spices-herbs`, `?place=g-gate` and the
  3D toggle. No data or asset URL other than those mirrored here was requested
  from `soukmap.com`.
- All chunk URLs were collected from the HTML, from the RSC payload and from
  string references inside the chunks themselves, then fetched (all HTTP 200).
- `sourceMappingURL` does not appear in any JS/CSS file; `.js.map` requests return 404.

## Note

The code and data belong to the SoukMap owner. `robots.txt` sets
`Content-Signal: search=yes,ai-train=no,use=reference` and disallows crawlers on
`/d/`, `/data/`, `/api/`, `/_next/`. Keep this mirror for private study and do
not republish it.
