# Deploying soukelahad.com to cPanel (Namecheap hosting)

The site is a **Vue 3 app prerendered into 831 static HTML pages** plus an
**Express API** (itineraries, visits, newsletter, publications, admin panel).
On cPanel the Node.js app serves both. The database is your cPanel **MySQL**
(phpMyAdmin) — the same code also runs on Vercel/Supabase unchanged.

```
Browser ─► Apache (Passenger) ─► passenger.cjs ─► server/prod.js
                                    │                ├─ dist/        831 prerendered pages, assets, sitemap, map
                                    │                └─ /api/*       Express → MySQL (cpaneluser_soukelahad)
```

---

## 1. Create the MySQL database

1. cPanel → **MySQL® Databases**.
2. Create database: `soukelahad`  → becomes `CPANELUSER_soukelahad`.
3. Create user: `souk_app` + a strong password (save it) → becomes `CPANELUSER_souk_app`.
4. **Add User To Database** → user `souk_app`, database `soukelahad`, privileges **ALL PRIVILEGES**.

## 2. Import the schema (phpMyAdmin)

1. cPanel → **phpMyAdmin** → select `CPANELUSER_soukelahad` in the left tree.
2. **Import** tab → choose `deploy/mysql-schema.sql` (from this repo) → **Go**.
3. You should see 8 tables: `itineraries, poi_suggestions, admin_users,
   admin_sessions, publications, subscribers, visits, app_settings`.

## 3. Upload the site

Option A — prebuilt package (recommended):
1. Run `bash deploy/make-cpanel-package.sh` (or download the already-built
   `soukelahad-cpanel.tar.gz` from the workspace).
2. cPanel → **File Manager** → create folder `/home/CPANELUSER/soukelahad`.
3. Upload `soukelahad-cpanel.tar.gz` there → right-click → **Extract**.

Option B — git: clone the repo into `/home/CPANELUSER/soukelahad`, run
`npm install && npm run build` (needs dev dependencies; slower on shared hosts).

## 4. Register the Node.js app

cPanel → **Setup Node.js App** → **Create Application**:

| Field | Value |
|---|---|
| Node.js version | 20.x or 22.x (≥ 18 required) |
| Application mode | Production |
| Application root | `soukelahad` |
| Application URL | `soukelahad.com` (leave the path box empty) |
| Application startup file | `passenger.cjs` |

Click **Create**, then open the app's config again for the environment
variables below.

## 5. Environment variables

Add in **Setup Node.js App → your app → Environment Variables**:

| Name | Value | Notes |
|---|---|---|
| `DB_HOST` | `localhost` | cPanel MySQL is local |
| `DB_NAME` | `CPANELUSER_soukelahad` | from step 1 |
| `DB_USER` | `CPANELUSER_souk_app` | from step 1 |
| `DB_PASS` | *the password from step 1* | |
| `NODE_ENV` | `production` | enables Secure cookies + strict mode |
| `ADMIN_BOOTSTRAP_EMAIL` | `admin@soukelahad.ma` | first login creates this admin |
| `ADMIN_BOOTSTRAP_PASSWORD` | *your admin password* | bootstrap only runs while `admin_users` is empty |

> `DB_HOST/DB_USER/DB_PASS/DB_NAME` switch the server to the MySQL driver.
> Without them it falls back to Supabase (if configured) or an in-memory
> store — that is why setting them matters.

Then click **Run NPM Install** (installs `express`, `mysql2`, `vue`, …) and
**Restart**.

## 6. Domain, SSL and DNS

1. cPanel → **Domains** → make sure `soukelahad.com` is the primary domain
   (its docroot is `public_html`).
2. Create/edit `public_html/.htaccess` (see `deploy/.htaccess`): Passenger
   block + **force-HTTPS redirect**. The Setup Node.js App UI writes the
   Passenger lines automatically.
3. cPanel → **SSL/TLS Status** → run **AutoSSL** (Let's Encrypt) for
   `soukelahad.com`.
4. Namecheap → **Domain List → soukelahad.com → Manage → Nameservers**:
   switch to *Custom DNS* and enter your hosting provider's nameservers
   (shown in cPanel home → *General Information*), or keep Namecheap DNS and
   point an **A record** `@` → your hosting server IP. Propagation: minutes–48 h.

## 7. Verify

```bash
curl https://soukelahad.com/api/health          # {"ok":true,...}
curl -I https://soukelahad.com/en/              # 200
curl -I https://soukelahad.com/sitemap.xml      # 200
```

Then in a browser:
- `https://soukelahad.com` — gateway page → language sites
- `https://soukelahad.com/admin` — log in with the bootstrap credentials
  (type the URL — there is deliberately no link to it anywhere in the UI)

## 8. SEO/GEO checklist after go-live

- Canonicals, hreflang (15 languages + x-default), OG/Twitter tags, JSON-LD
  (`LocalBusiness`, `Article`, FAQ/HowTo) are baked into the prerendered
  pages with `https://soukelahad.com` — nothing to change on the host.
- Google Search Console → add property `https://soukelahad.com` → submit
  `https://soukelahad.com/sitemap.xml`.
- Bing Webmaster Tools → import from GSC → same sitemap.
- `llms.txt` and `robots.txt` at the site root are regenerated with the new
  domain at build time.
- Keep `https://soukelahad.com/llms.txt` fetchable (GEO/answer engines).

## 9. Vercel mirror (optional)

The repo still deploys to Vercel automatically (Supabase driver there).
Because every canonical tag now points to `soukelahad.com`, Google treats the
Vercel copy as a mirror. To avoid any duplicate-content ambiguity you can
delete the Vercel project, or keep it purely as a fallback.

## Troubleshooting

| Symptom | Fix |
|---|---|
| 503 / Passenger error page | Wrong startup file, or app root path — check Setup Node.js App; read the app's `stderr.log` in the app root |
| `/api/health` OK but `/api/itineraries` 500 | DB env vars wrong — check user/password/database name (they must start with `CPANELUSER_`) |
| Login says invalid on first try | Bootstrap creates the admin only when `admin_users` is empty AND both `ADMIN_BOOTSTRAP_*` vars are set |
| Arabic renders as `????` | Database was created without utf8mb4 — re-import `deploy/mysql-schema.sql` |
| Mixed-content warnings | Force-HTTPS .htaccess rule missing |
