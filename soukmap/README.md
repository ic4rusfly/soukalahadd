# SoukMap client source recovery

Target: https://soukmap.com/ (SoukMap, Souk El Had market, Agadir).
Date of capture: 2026-12-15.

This folder holds the public client code that the site sends to every browser.
It was downloaded with plain HTTP requests, split into single modules, and
formatted. No source maps exist on the server, so the code is the minified
build output, formatted for reading. Original file names, TypeScript types and
comments are not in the build. Server code and any private data are not public
and are not here.

## Stack found in the build

- Next.js (App Router, Turbopack build), React `19.3.0-canary-cbb046ab-20260731`.
- 2D map: Leaflet `1.9.4` with react-leaflet. Tiles: OpenStreetMap.
- 3D map: three.js (bundled, revision string minified away), WebGL renderer,
  OrbitControls, custom sky shader and procedural canvas textures.
- 3 languages: English, French, Arabic (RTL).
- PWA: manifest, service worker, install banner.
- Hosting: Vercel (`x-vercel-id`, `soukmap.vercel.app`).

## Where to look first

| What | File |
| --- | --- |
| 2D map drawing (zones, gates, routes, labels, tiles) | `src/app/2d-map/2d-map.js` |
| 3D map scene (three.js objects, buildings, gates, textures, camera) | `src/app/3d-map/3d-map.js` |
| App UI (search, category list, place sheet, gate list, info, i18n) | `src/app/ui/ui.js` |
| Raw market data (zones, areas, gates, categories, mapping) | `data/raw-data.json`, `data/zones.json` |
| Zone style and colours | `src/app/data/module-7929.js`, `data/zone-style.json` |
| Zone icons, titles, floor plan, sector colours | `src/app/data/module-9308_28600.js` |
| Category families and search groups | `src/app/data/module-11013_10162.js`, `data/category-groups.json` |
| POIs, services, sign landmarks | `src/app/data/module-45939_36971.js` |
| Map label / badge layout helper | `src/app/data/module-72345_95925.js` |
| Guide sector polygons + souk center | `src/app/data/module-25005.js`, `data/guide-sectors.json` |
| PWA install, service worker component, brand mark | `src/app/pwa/pwa-and-install.js` |
| Service worker | `public/sw.js` |
| Web manifest | `public/manifest.webmanifest` |
| Icons, favicon, OG image, Leaflet images | `public/` (`icons/`, `media/`, root files; see table below) |
| Formatted full chunks | `src/beautified/` |
| Single-module split (all 211 modules, vendor included) | `src/modules/<chunk>/module-<ids>.js` |
| Original minified chunks | `chunks/` |
| Original HTML | `index.html` |

Note: `src/app/2d-map/2d-map.js` starts at line 430 of its module and
`src/app/3d-map/3d-map.js` starts at line 23770 (after the three.js library).
They are excerpts of larger module closures, so they are for reading, not for
running as-is. The complete runnable units are in `src/modules/`.

## Data recovered (plain JSON in `data/`)

| File | Content |
| --- | --- |
| `raw-data.json` | areas: 15, categories: 33, categoryAreas: 76 links, gates: 16 (names en/fr/ar, aliases, number, coordinates). Functions `getCategoriesForArea`, `getClosestGatesToArea`, `gateMark` are stripped by JSON. |
| `zones.json` | 15 zones with id, letter, translations, legacy ids, polygon rings, use shares, category records. |
| `zone-style.json` | zone colours, `project`, `projectPlaces`, `pointInRing`, `directionsUrl`. |
| `zone-details.json` | names of the exported functions only (functions do not serialize). |
| `category-groups.json` | category families with translated names and category slugs. |
| `guide-sectors.json` | guide sector polygons and `SOUK_CENTER`. |
| `module-44278.json` | three compressed strings used for original zone text. |

The site stores its data compressed inside JS module 30592 (a full Brotli
decoder is bundled). `extract-data.mjs` runs that module in a sandbox and
writes the decompressed objects as JSON.

## Chunk index (what each downloaded file is)

| Chunk | Size | Role |
| --- | --- | --- |
| `432zolb5dlc-v.js` | 634 KB | three.js r1xx + SoukMap 3D map (app code = module 56054, lines 23770-end) |
| `1s4lzqxjn--x3.js` | 176 KB | Leaflet 1.9.4 (module 32322) + react-leaflet (start of 43851) + SoukMap 2D map (module 43851 from line 430) |
| `3vvuyodesyn7s.js` | 235 KB | React DOM + Next.js client runtime (29 modules) |
| `3qisnfbkl8c3v.js` | 162 KB | Next.js framework runtime (80 modules) |
| `0c0hxoamwjsbw.js` | 112 KB | Legacy polyfill bundle (`noModule`, webpack-style IIFE) |
| `3on31jhdi7ylq.js` | 63 KB | App UI: module 44233 + lucide-style icon components |
| `3omcm7y3hbp42.js` | 39 KB | App data and helpers: compressed dataset (30592/44278/23282/32332), style (7929), zone details (9308/28600), categories (11013/10162), guide sectors (25005), labels (87588) |
| `1wzrimtqkb5lh.js` | 32 KB | React shared runtime (30 modules) |
| `3j3ehhjzvuc6g.js` | 31 KB | App helpers: PWA install/service worker/brand (7877+53834+69226+29538+59686+39986), storage hook, strength colors, i18n, vendor libs |
| `3f9j1usarnqoo.js` | 11 KB | App services, POIs and signs data (45939), distance helper (36971), layout helpers (72345/95925), icon (63676) |
| `2cyiiq5w_fzri.js` | 10 KB | Lazy loaders and small shared modules |
| `0exmah3hlq4s6.js` | 553 B | Lazy loaders: 13088 loads 2D map chunk set, 60327 loads 3D map chunk set |
| `1pf1wrq22ppow.js`, `0p1i7ldcr73wh.js` | 4 KB, 4 KB | "Page not on the map" view, notice component, map icon |
| `3imwbspjinowh.js`, `1hona3o9rbs86.js`, `3k7s53btyk7z4.js` | 2 KB each | Lazy chunk sets for map badges and 2D/3D views |
| `0-6dt2htor4qv.js` | 2 KB | Shared CSS class strings (buttons, loading) |
| `0exmah3hlq4s6.js` etc. | small | Lazy chunk loaders |
| `turbopack-0z43w-dedch7f.js` | 10 KB | Turbopack module loader runtime |
| `1io5aly38e0yt.css` | 62 KB | Main styles |
| `44ioy7k0geuqh.css` | 11 KB | Leaflet styles + app map styles |
| `2u9zf9b0yt2w-.css` | 3.9 KB | PWA install banner styles |

CSS URLs: `https://soukmap.com/_next/static/immutable/chunks/<file>`.
JS chunks: `https://soukmap.com/_next/static/immutable/chunks/<file>`.

## Map feature summary (seen in the code)

2D map (`2d-map.js`):
- Leaflet map in a container; zones drawn as polygons with per-zone colours
  and soft blur (`zoneBlur`, `--zone-color`, SVG filter).
- Gates as markers/labels, saved gate, user position, route polyline, ETA,
  walking state, reset-view event (`soukmap:reset-view`).
- Services and landmark markers, labels that avoid each other
  (`layoutMapBadges`, `zoneLabelCandidates`), panes by z-index
  (`plan-floor`, `plan-halls`, `plan-aisles`, `plan-stalls`).
- Floor plan, market boundary, yard walls, halls, aisles, stalls from module
  9308.
- Tiles from OpenStreetMap with attribution.

3D map (`3d-map.js`):
- WebGLRenderer with antialias, sRGB output, ACES tone mapping, exposure 1.05,
  shadows (auto update off, manual needsUpdate).
- Scene fog `#f4ead9`, sky dome with gradient shader (`top #5f9fd8`,
  `horizon #f4ead9`), hemispheric light `#fff8ec` / `#b9a88a`.
- PerspectiveCamera 37 degrees, OrbitControls: damping off, max polar angle
  PI/2.12, min distance 35, max distance 1400.
- Procedural canvas textures: paving, wall, roof/tile, wood, stone, stall
  cloth (`hsl(17 ...)`), generated at runtime.
- Market exterior (gates from a 2023 gate walk) and interior
  (OSM footprints); gates and zones as selectable 3D objects with labels
  (`gate:<id>`, `zone:<id>`).
- Accessibility label: "Interactive 3D overview of Souk El Had".

## Public assets (downloaded, in `public/`)

All files came from `https://soukmap.com/` with HTTP 200 and the sizes shown
were checked with `file`.

| File | Source URL | Size |
| --- | --- | --- |
| `favicon.ico` | `/favicon.ico?favicon.02p9x7-4y98-w.ico` | 2,337 B, 16/32/48 px ICO |
| `icon.svg` | `/icon.svg?icon.1uv-7oa6gbmwc.svg` | 497 B, SVG 512 viewBox |
| `apple-icon.png` | `/apple-icon.png?apple-icon.2qfd7lcybv2x_.png` | 2,294 B, 180x180 |
| `opengraph-image.png` | `/opengraph-image.png?opengraph-image.3bz1s8tigmrfs.png` | 14,925 B, 1200x630 (OG + Twitter card) |
| `icons/icon-192.png` | `/icons/icon-192.png` | 3,162 B, 192x192 |
| `icons/icon-512.png` | `/icons/icon-512.png` | 7,419 B, 512x512 |
| `icons/maskable-192.png` | `/icons/maskable-192.png` | 2,118 B, 192x192 |
| `icons/maskable-512.png` | `/icons/maskable-512.png` | 4,863 B, 512x512 |
| `icons/shortcut-categories.png` | `/icons/shortcut-categories.png` | 471 B, 192x192 |
| `icons/shortcut-gates.png` | `/icons/shortcut-gates.png` | 918 B, 192x192 |
| `icons/shortcut-info.png` | `/icons/shortcut-info.png` | 1,600 B, 192x192 |
| `media/layers.20bhq2yj4r-o7.png` | `/_next/static/immutable/media/layers.20bhq2yj4r-o7.png` | 696 B, 26x26 (Leaflet layer control) |
| `media/layers-2x.0smrnln2b1gpy.png` | `/_next/static/immutable/media/layers-2x.0smrnln2b1gpy.png` | 1,259 B, 52x52 |
| `media/marker-icon.38p7fa7moljse.png` | `/_next/static/immutable/media/marker-icon.38p7fa7moljse.png` | 1,466 B, 25x41 (Leaflet default marker) |

Notes on the map images:
- Leaflet CSS references `../media/<file>` from the chunks folder, so the real
  path is `/_next/static/immutable/media/`. The files keep their hashed names.
- `marker-icon-2x.png`, `marker-shadow.png` and the Leaflet images control
  icons are not in the CSS or code. The 2D map uses its own SVG/HTML markers.
- The 3D map makes all its textures on a canvas at runtime. It uses no image
  files.
- A search of all code and data for other image URLs found only
  `/favicon.ico`, `/apple-icon.png`, `/icon.svg` and the manifest icons.

## Limits

- No source maps: `*.js.map` returns 404.
- Names in the build are minified (`eO`, `sL`, `eY`, ...). Function roles are
  inferred from behavior and string content, not from original names.
- The data JSON drops functions and shows `"[circular]"` only if a true cycle
  exists; none were found in the exported data.
- This is client code only. API routes, database, build config and server
  components are not in the browser bundle.
- Use it only for lawful study or interoperability. The code stays the
  property of its author (SoukMap); no license file was found on the site.

## Run it locally

```sh
cd soukmap-client
node serve.mjs
```

Open `http://127.0.0.1:4173/`. The preview server maps the site paths to
local files: `/_next/static/immutable/chunks/*` -> `chunks/`,
`/_next/static/immutable/media/*` and `/icons/*` -> `public/`, and
`/d/*` -> `data/d/`. The runtime data bundle `data/d/c.bin` (39,686 B,
from `https://soukmap.com/d/c.bin?v=40fa650a91`) is needed for the map to
load. The 2D map uses live OpenStreetMap tiles, so it needs internet access.

## Scripts in this folder

- `serve.mjs`: local preview server for the captured site.
- `split-modules.mjs`: splits the Turbopack chunks in `chunks/` into
  `src/modules/` (run with `node`, then Prettier).
- `extract-data.mjs`: runs the data modules in a sandbox and writes `data/*.json`.
