# Souk El Had · Agadir — visitor guide

The Souk El Had market site: the **Souk Al Ahed Map** (an interactive market
map with a native **A→B walking itinerary** and a 3D walk-through) embedded
in a full visitor guide — in **six languages**, prerendered for **SEO**,
deployed on **Vercel** with an **Express** API.

> Stack: **Vue 3 + Vite** (client & SSR) · **Express 5** (API & fallbacks) ·
> **Supabase-ready** persistence (in-memory today, `itineraries` table when
> keys are set) · the map client is the recovered **soukmap** build served
> from `soukmap/`.

## Features

- **Souk Al Ahed Map** (`/{lang}/map`) — the recovered soukmap client served
  at `/app` and embedded in the site's own chrome (site header/footer, the
  page is prerendered and in the sitemap). 16 gates, 15 zones, category
  search, 2D map and 3D view; deep links (`?place=…&from=…&panel=…&q=…`)
  are forwarded into the app; the app language follows the site language.
- **A→B itinerary** — the map app's native router: choose where you are
  (tap the map, "my location" or a gate) and where you want to go; it draws
  the walking route, turn-by-turn steps and a 3D walk-through. Shareable
  URLs, no server round-trip.
- **Google Maps directions** — visitors who are not in the souk yet get a
  floating "Google Maps directions" button on the map page (and gate cards
  across the site deep-link straight into the map's gate panels).
- **3D hero** — the home hero renders the market's 15 zone rings + 13 gates
  in WebGL (the map app's own zone data), slowly rotating, with a static
  poster fallback when WebGL is unavailable.
- **Zellige** — a Moroccan star-and-cross lattice texture (site palette,
  hand-drawn SVG tile) runs quietly behind the whole site.
- **Content** — visit guide, finds/products, 81 prerendered markdown
  articles (27 guides × en/fr/ar), history/culture/agriculture/nearby topic
  pages with sources, Darija phrases, FAQ, privacy & terms.
- **Languages** — en, fr, ar (RTL), es, de, it. Per-route dictionaries,
  hreflang alternates, language gateway at `/`.
- **SEO & geo** — fully prerendered HTML (159 pages), canonical + hreflang +
  OpenGraph/Twitter cards + geo meta (30.4128, −9.5796) + JSON-LD
  (WebSite, TouristAttraction, Article, FAQPage, BreadcrumbList),
  `sitemap.xml` with hreflang alternates, `robots.txt`, designed 404s.

## Commands

```bash
npm install
npm run dev        # Vite (5173) + Express API (3001)
npm run build      # articles index → client → soukmap → SSR → prerender
npm run preview    # serve dist/ + API on :3001 (local mirror of prod)
```

Build steps individually: `build:data` (articles index), `build:client`,
`build:soukmap` (copies the map client into `dist/`), `build:ssr`,
`build:prerender`.

## Layout

```
client/            Vue app (src/pages, components, i18n, lib, styles)
  index.html       prerender shell (<!--app-head--> / <!--app-html-->)
soukmap/           the Souk Al Ahed Map client (served at /app)
  data/            zone rings, gates, categories, overlays (zone colors feed
                   the home 3D hero too)
  chunks/          the built app bundle (UI rethemed to the site palette)
server/            Express factory (app.js), itinerary store (JSON ⇄
                   Supabase), prod/dev entrypoints
api/index.js       Vercel function entry (html404 catch-all)
shared/            site structure shared by router/prerenderer/sitemap
scripts/           dev runner, articles index builder, prerenderer
public/            static assets: fonts, images, history photos, content/
supabase/          migrations (itineraries, poi_suggestions)
```

## Deploy (Vercel)

`vercel.json` wires it up: `npm run build` → static `dist/` (CDN) with
rewrites sending `/app` (+ its chunks/media/data paths) and `/api/*` **and
unknown paths** to the Express function (`api/index.js`). `/map` 308-
redirects to `/en/map`. Static files always win over rewrites.

Set `VITE_SITE_URL` (build-time) to the canonical domain so canonical,
hreflang and sitemap URLs are correct — production uses
`https://soukelahad.com` (deployed on cPanel; see `CPANEL-DEPLOY.md`).
The Vercel deployment acts as a mirror.

### Admin panel (`/admin`)

Multi-user admin (roles: admin / editor) secured by scrypt-hashed passwords,
server-side sessions (HttpOnly cookie + CSRF), escalating lockout on failed
logins (30 s → 15 min) and honeypot + timing antibot.

First run — pick one:

```bash
# local / one-off:
node scripts/seed-admin.mjs you@example.com "a-long-password" "Your Name" admin
# or on Vercel: set env vars ADMIN_BOOTSTRAP_EMAIL + ADMIN_BOOTSTRAP_PASSWORD
# (≥ 10 chars) and simply log in once — the account is created on first use.
```

Inside: statistics (privacy-friendly, cookieless first-party beacon + optional
GA4 id injected at runtime), publications (multi-language news/history/culture
posts, draft → published), mailing subscribers + SMTP scaffold, users and
settings. Data lives in Supabase tables (`supabase/migrations/0002_admin.sql`)
when `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` are set, in `server/data/admin/`
(gitignored) otherwise.

### Supabase

With `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` set, saved itineraries
persist to the `itineraries` table (see `supabase/migrations/0001_init.sql`);
without them the store keeps an in-memory Map. Same interface either way.

## Data & attribution

Map data inside the map app derived from © OpenStreetMap contributors
(ODbL); historical photos from Wikimedia Commons (CC BY-SA 3.0, see
`public/assets/history/ATTRIBUTION.md`); visitor facts from Visit Agadir.
