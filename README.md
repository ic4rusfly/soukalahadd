# Souk El Had — soukelahad.com

Multilingual visitor guide for **Souk El Had** (Souk Al Ahed), the great
traditional market of Agadir, Morocco — a static-first site of 846
prerendered pages in **15 languages**, an embedded interactive market map,
A→B walking itineraries, a publications/blog system and a full admin panel.

Production: **https://soukelahad.com** (cPanel + Node.js + MySQL).
The same codebase also deploys to Vercel with Supabase as a mirror.

---

## Architecture

```
build (npm run build)
  ├─ build:data          articles + publications indexes from content/
  ├─ build:client        Vite → dist/ (browser bundle)
  ├─ build:soukmap       map mirror → dist/soukmap (served at /app)
  ├─ build:ssr           SSR bundle → dist-ssr/
  └─ build:prerender     renders 846 static pages + sitemap + robots + llms.txt

runtime (Passenger / Node)
  └─ server/prod.js      serves dist/ statics + Express API + admin shell
      ├─ POST /api/itineraries        saved walking routes
      ├─ POST /api/collect            cookieless visit analytics (GDPR-friendly)
      ├─ POST /api/contact            contact form (honeypot + rate limit + reCAPTCHA v3)
      ├─ POST /api/subscribe          newsletter (honeypot + reCAPTCHA v3 when set)
      ├─ GET  /api/publications(/:s)  published posts
      ├─ GET  /api/public-config      GA4 id + reCAPTCHA site key
      └─ /api/admin/*                 session auth (scrypt, CSRF, lockout)
```

**Database drivers (auto-selected at runtime, same interface):**

| Priority | Driver | Enabled by | Used for |
|---|---|---|---|
| 1 | **MySQL** (mysql2 pool) | `DB_HOST` + `DB_USER` + `DB_NAME` | cPanel hosting |
| 2 | Supabase | `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` | Vercel hosting |
| 3 | in-memory / JSON file | (nothing) | local dev, zero config |

Schema: [`deploy/mysql-schema.sql`](deploy/mysql-schema.sql) (phpMyAdmin
import) — 9 tables, utf8mb4 (Arabic/Farsi safe). Supabase equivalent lives
in [`supabase/migrations/`](supabase/migrations/).

Environment: variables come from the real environment **or** a `.env` file
in the app root (`server/env.js` loads `.env` without overriding existing
vars — Passenger-friendly). See [`.env.example`](.env.example).

---

## Features

- **846 prerendered pages** in en fr ar es de it pt ru zh ja ko fa tr nl hi
  (RTL for ar + fa; article bodies in six core languages, EN fallback).
  Sitemap with hreflang ×15 + x-default; canonical URLs on
  `https://soukelahad.com`.
- **SEO/GEO**: per-route titles/descriptions, Open Graph + Twitter cards,
  JSON-LD (`LocalBusiness`, `Article`, `BreadcrumbList`, `FAQPage`,
  `HowTo`, `ContactPage`), `llms.txt` for answer engines, PWA manifest +
  service worker.
- **Interactive map** (2D/3D, zones, 13 gates) embedded at `/{lang}/map`,
  powered by the mirrored client under `/app`.
- **Publications**: multi-language draft/publish workflow from the admin
  panel; seed posts prerendered, admin-created posts served through the API.
- **Admin panel** at `/admin` (typed URL only, never linked in the UI):
  scrypt-hashed passwords, escalating lockout, CSRF double-submit,
  honeypot + timing antibot, users/roles, publications, subscribers,
  contact messages, settings, visit statistics.
- **Contact form** (`/{lang}/contact`): messages always stored
  (`contact_messages` table), emailed via SMTP when configured, protected
  by honeypot + 5/hour rate limit + reCAPTCHA v3 (when keys are set).
- **Theming**: light/dark toggle, first visit follows device preference.
- Self-hosted fonts (Fraunces, Hanken Grotesk, Noto Sans Arabic — OFL).

---

## Repository layout

```
api/                  Vercel serverless entry
client/               Vue 3 app (pages, components, i18n ×15, router)
content/              seed publications (JSON, multi-language)
public/               static assets served at / (images, fonts, articles md)
map/                  prebuilt map client mirror (served at /app)
scripts/              build + prerender + tests (prerender.mjs, copy-soukmap.mjs, test-mysql-api.mjs)
server/               Express app: app.js, admin.js, adminStore.js, store.js,
                      visits.js, mail.js, captcha.js, mysql.js, env.js, prod.js
shared/               constants shared by client + server + scripts (site.js)
supabase/             Postgres migrations (Supabase driver)
deploy/               cPanel kit: mysql-schema.sql, .htaccess, install script,
                      package builder
CPANEL-DEPLOY.md      full cPanel hosting runbook (start here for hosting)
```

---

## Local development

```bash
npm install
npm run build        # full build (846 pages)
npm start            # http://localhost:3001 (statics + API)
# or: npm run dev    # vite dev server + API proxy
```

Without any env vars everything still works (in-memory store). To exercise
the MySQL driver locally point `DB_*` at any MySQL/MariaDB with the schema
imported, then run the driver test suite:

```bash
node scripts/test-mysql-api.mjs     # 25+ end-to-end API tests (shim engine)
```

## Deployment

### cPanel (primary)

Follow **[CPANEL-DEPLOY.md](CPANEL-DEPLOY.md)** — MySQL Database Wizard →
phpMyAdmin import → upload package (`bash deploy/make-cpanel-package.sh`) →
Setup Node.js App (startup file `passenger.cjs`) → `.env` →
`bash deploy/install-cpanel.sh` → AutoSSL → done.

### Vercel (mirror)

GitHub push → automatic deploy. Point `SUPABASE_URL` +
`SUPABASE_SERVICE_ROLE_KEY` at a Supabase project with the migrations
applied (service-role key is only used server-side, never shipped to the
browser).

## Environment variables reference

| Variable | Purpose |
|---|---|
| `DB_HOST` `DB_PORT` `DB_NAME` `DB_USER` `DB_PASS` | MySQL driver (cPanel) |
| `SUPABASE_URL` `SUPABASE_SERVICE_ROLE_KEY` | Supabase driver (Vercel) |
| `NODE_ENV` | `production` → Secure cookies |
| `ADMIN_BOOTSTRAP_EMAIL` `ADMIN_BOOTSTRAP_PASSWORD` | first admin, created on first login while the users table is empty |
| `SMTP_HOST` `SMTP_PORT` `SMTP_SECURE` `SMTP_USER` `SMTP_PASS` | contact-form mail delivery |
| `CONTACT_TO` `CONTACT_FROM` | notification inbox / from address |
| `RECAPTCHA_SITE_KEY` `RECAPTCHA_SECRET_KEY` `RECAPTCHA_MIN_SCORE` | reCAPTCHA v3 on contact + subscribe |
| `VITE_SITE_URL` | build-time canonical origin override (default `https://soukelahad.com`) |

## Security notes

- Passwords: scrypt (N=16384, per-user salt), never plaintext, never sent.
- Sessions: random 256-bit tokens, stored hashed (sha256), 8 h TTL,
  HttpOnly + SameSite=Strict cookies.
- Admin API: CSRF double-submit on every mutating request; per-IP failed
  login lockout with escalating timeouts; honeypot + elapsed-time antibot.
- Contact/subscribe: honeypot, rate limiting, server-side reCAPTCHA v3
  verification when configured.
- The service-role/database credentials only ever live in server env —
  never in client code or bundles.

## Data / content sources

- Map geometry derived from OpenStreetMap (© OpenStreetMap contributors,
  ODbL) — credit kept in the map UI, not the site footer.
- Historical photos of Agadir (1930s, public domain) — attributions in
  `public/assets/history/ATTRIBUTION.md`.
- Illustrations are AI-generated or license-verified.
- Fonts under the SIL Open Font License (`public/assets/fonts/`).

## License

Private project. All rights reserved for original text and design.
