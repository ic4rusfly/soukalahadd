# Souk El Had · Agadir — visitor guide

A ground-up rebuild of the Souk El Had market site: an interactive
**soukmap-grade market map**, an **A→B walking itinerary with turn-by-turn
guidance**, and a full visitor guide — in **six languages**, prerendered for
**SEO**, deployed on **Vercel** with an **Express** API.

> Stack: **Vue 3 + Vite** (client & SSR) · **Express 5** (API & fallbacks) ·
> **Supabase-ready** data layer (JSON bundle today, Supabase tables when keys
> are added) · **Leaflet + OpenStreetMap**.

## Features

- **Market map** (`/{lang}/map`) — plan polygons (217), alleys & streets (109
  ways), 13 numbered gates, 51 emoji POIs across 30 categories, search,
  category chips, layer toggles, locate-me, click-through routing.
- **A→B route planner** (`/{lang}/route`) — pick origin/destination by search,
  "my location", or click-to-pick on the map. Client-side A\* over the bundled
  pedestrian graph (`shared/routing.js`): distance, walking time, localized
  turn-by-turn steps, shareable URL, saved routes (localStorage), and live
  **guidance mode** with GPS tracking, off-route recalculation, progress and
  optional voice announcements (speechSynthesis, localized).
- **Content** — visit guide, finds/products, 81 prerendered markdown articles
  (27 guides × en/fr/ar), history/culture/agriculture/nearby topic pages with
  sources, Darija phrases, FAQ, privacy & terms.
- **Languages** — en, fr, ar (RTL), es, de, it. Per-route dictionaries,
  hreflang alternates, language gateway at `/`.
- **SEO & geo** — fully prerendered HTML (165 pages), canonical + hreflang +
  OpenGraph/Twitter cards + geo meta (30.4128, −9.5796) + JSON-LD
  (WebSite, TouristAttraction, Article, FAQPage, BreadcrumbList),
  `sitemap.xml` with hreflang alternates, `robots.txt`, designed 404s.

## Commands

```bash
npm install
npm run dev        # Vite (5173) + Express API (3001)
npm run build      # data → client → SSR → prerender (produces dist/)
npm run preview    # serve dist/ + API on :3001 (local mirror of prod)
```

Build steps individually: `build:data` (map + articles indexes),
`build:client`, `build:ssr`, `build:prerender`.

## Layout

```
client/            Vue app (src/pages, components, i18n, lib, styles)
  index.html       prerender shell (<!--app-head--> / <!--app-html-->)
server/            Express factory (app.js), store (JSON ⇄ Supabase), prod/dev
api/index.js       Vercel function entry (html404 catch-all)
shared/            isomorphic routing engine, categories, site structure
data/              source data: OSM-derived raw/, gates, products, polygons
scripts/           dev runner, data builders, prerenderer
public/            static assets: fonts, images, history photos, content/
supabase/          migrations (itineraries, poi_suggestions) — for later
```

## Deploy (Vercel)

`vercel.json` wires it up: `npm run build` → static `dist/` (CDN) with
rewrites sending `/api/*` **and unknown paths** to the Express function
(`api/index.js`). Static files always win over rewrites.

Set `VITE_SITE_URL` (build-time) to the canonical domain so canonical,
hreflang and sitemap URLs are correct — default is
`https://soukalahadd.vercel.app`.

### Supabase (deferred)

The data layer already switches automatically: with `SUPABASE_URL` +
`SUPABASE_SERVICE_ROLE_KEY` set, itinerary persistence moves to the
`itineraries` table (see `supabase/migrations/0001_init.sql`) without any
code changes. Map geometry stays in the bundled JSON either way.

## Data & attribution

Map geometry derived from © OpenStreetMap contributors (ODbL); historical
photos from Wikimedia Commons (CC BY-SA 3.0, see
`public/assets/history/ATTRIBUTION.md`); visitor facts from Visit Agadir.
