# Deploying soukelahad.com to cPanel (Namecheap hosting)

The site is a **Vue 3 app prerendered into 831 static HTML pages** plus an
**Express API** (itineraries, visits, newsletter, publications, admin panel).
On cPanel the Node.js app serves both. The database is your cPanel **MySQL**
(phpMyAdmin) — MySQL is the one and only database driver.

```
Browser ─► Apache (Passenger) ─► passenger.cjs ─► server/prod.js
                                    │                ├─ dist/        831 prerendered pages, assets, sitemap, map
                                    │                └─ /api/*       Express → MySQL (cpaneluser_soukelahad)
```

---

## 1. Create the MySQL database

**Option A — MySQL® Database Wizard (recommended, 4 steps):**

1. cPanel → **MySQL® Database Wizard**.
2. **Step 1 — Create a database:** type `soukelahad` → *Next Step*.
   cPanel creates `CPANELUSER_soukelahad` — note the full name shown.
3. **Step 2 — Create the database users:** username `souk_app`, a strong
   password (or generate one; **save it — it goes into `.env` later**) →
   the user becomes `CPANELUSER_souk_app`.
4. **Step 3 — Add user to the database:** tick **ALL PRIVILEGES** → *Next Step*.
5. **Step 4 — Done.** You land on a summary page; nothing else to tick.

**Option B — classic MySQL® Databases:** create database + user manually
and use **Add User To Database** (same result — see the original steps below).

Either way, write down three values now (used in step 5 / `.env`):
`DB_NAME` = `CPANELUSER_soukelahad`, `DB_USER` = `CPANELUSER_souk_app`,
`DB_PASS` = the password you chose.

## 2. Import the schema (phpMyAdmin)

1. cPanel → **phpMyAdmin** → select `CPANELUSER_soukelahad` in the left tree.
2. **Import** tab → choose `deploy/mysql-schema.sql` (from this repo or the
   upload package) → **Go**.
3. You should see **9 tables**: `itineraries, poi_suggestions, admin_users,
   admin_sessions, publications, subscribers, visits, app_settings,
   contact_messages`.

## 3. Upload the site

### Option A — Git deploy (recommended once live; enables auto-updates)

Connect the repo directly to cPanel so every `git push` to `main` can be
pulled and rebuilt automatically (full walkthrough in the repo):

1. **Deploy key:** cPanel → **Terminal** →
   ```bash
   ssh-keygen -t ed25519 -f ~/.ssh/souk_deploy -N '' -C 'cpanel-deploy'
   cat ~/.ssh/souk_deploy.pub
   ```
   GitHub → repo → **Settings → Deploy keys → Add deploy key** → paste it
   (read-only is enough). Then tell SSH to use it:
   ```bash
   printf 'Host github.com\n  IdentityFile ~/.ssh/souk_deploy\n' >> ~/.ssh/config
   ssh -T git@github.com   # should greet your account
   ```
2. **Clone as the app root** (first time only — move the extracted-tarball
   folder aside and keep its `.env`):
   ```bash
   mv ~/souk.com ~/souk.com.old            # keep .env from it
   ```
   cPanel → **Git Version Control** → Create:
   - Clone URL: `git@github.com:ic4rusfly/soukalahadd.git`
   - Repository path: `souk.com` (must match the app root!)
   After creation: **Manage → Deploy from Git** / or Terminal:
   ```bash
   git clone git@github.com:ic4rusfly/soukalahadd.git ~/souk.com
   cp ~/souk.com.old/.env ~/souk.com/.env
   source /home/needkhcf/nodevenv/souk.com/*/bin/activate
   cd ~/souk.com && npm ci --include=dev && npm run build && touch tmp/restart.txt
   ```
3. **Automatic updates** — the repo ships `deploy/auto-update.sh`
   (pull → rebuild only when files changed → restart → log). Install the
   cron in cPanel → **Terminal**:
   ```bash
   cd ~/souk.com && chmod +x deploy/auto-update.sh
   (crontab -l 2>/dev/null; echo '*/15 * * * * bash ~/souk.com/deploy/auto-update.sh') | crontab -
   ```
   From now on: merge a PR on GitHub → the site updates itself within
   15 minutes (log: `~/souk.com/auto-update.log`).

### Option B — prebuilt package (one-off / no git)

1. Run `bash deploy/make-cpanel-package.sh` (or download the already-built
   `soukelahad-cpanel.tar.gz` from the workspace).
2. cPanel → **File Manager** → create folder `/home/CPANELUSER/soukelahad`.
3. Upload `soukelahad-cpanel.tar.gz` there → right-click → **Extract**.
4. After extraction make the scripts executable:
   `chmod +x deploy/*.sh passenger.cjs` (or run them via `bash …`).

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

## 5. Environment configuration

Two equivalent ways — pick one:

**Option A — `.env` file (recommended, survives app rebuilds):**
1. In File Manager (app root), copy `.env.example` → `.env`.
2. Edit `.env` and fill in: `DB_NAME`, `DB_USER`, `DB_PASS` (step 1),
   `ADMIN_BOOTSTRAP_EMAIL`, `ADMIN_BOOTSTRAP_PASSWORD`, plus `SMTP_*` and
   `RECAPTCHA_*` when you enable mail/captcha (see below).
3. The app loads `.env` at startup; real env vars win over `.env` values.

**Option B — Setup Node.js App → Environment Variables UI:**

| Name | Value | Notes |
|---|---|---|
| `DB_HOST` | `localhost` | cPanel MySQL is local |
| `DB_NAME` | `CPANELUSER_soukelahad` | from step 1 |
| `DB_USER` | `CPANELUSER_souk_app` | from step 1 |
| `DB_PASS` | *the password from step 1* | |
| `NODE_ENV` | `production` | enables Secure cookies + strict mode |
| `ADMIN_BOOTSTRAP_EMAIL` | *your admin email* | first login creates this admin |
| `ADMIN_BOOTSTRAP_PASSWORD` | *your admin password* | bootstrap only runs while `admin_users` is empty |

> `DB_HOST/DB_USER/DB_PASS/DB_NAME` switch the server to the MySQL driver.
> Without them the server falls back to a JSON file store — that is why
> setting them matters.

Then click **Run NPM Install** (installs `express`, `mysql2`, `nodemailer`,
`vue`, …) — or just run the one-time installer below — and **Restart**.

### 5b. One-time installer

In a cPanel terminal (or SSH), inside the app root:

```bash
bash deploy/install-cpanel.sh
```

It installs dependencies, loads `.env`, verifies the MySQL connection and
all 9 tables, builds `dist/` if missing, restarts Passenger and prints a
health report. Safe to re-run (`--force` redoes everything).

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
curl -I https://soukelahad.com/contact          # 200 (redirects to /{lang}/contact)
curl -X POST https://soukelahad.com/api/contact \
     -H 'Content-Type: application/json' \
     -d '{"email":"test@example.com","message":"Hello from curl test","name":"Test"}'
# → {"ok":true,"sent":false}  (sent:true once SMTP_* is configured)
```

Then in a browser:
- `https://soukelahad.com` — gateway page → language sites
- `https://soukelahad.com/contact` — the contact form (every language)
- `https://soukelahad.com/admin` — log in with the bootstrap credentials
  (type the URL — there is deliberately no link to it anywhere in the UI)

Contact messages are stored in the `contact_messages` table and readable
via `GET /api/admin/messages` (session cookie from an admin login).

## 8. Contact form: SMTP + reCAPTCHA v3

**SMTP** — until configured, the form stores every message in the database
(scaffold mode) but does not send email.

1. Create the sending mailbox: cPanel → **Email Accounts** → e.g.
   `contact@soukelahad.com`.
2. Get the connection details from the account's *Connect Devices / mail
   client settings*: server `mail.soukelahad.com`, port 465 (SSL) or 587
   (STARTTLS), the mailbox password.
3. Put them into `.env` (see `.env.example`):

   | Var | Example |
   |---|---|
   | `SMTP_HOST` | `mail.soukelahad.com` |
   | `SMTP_PORT` | `465` (SSL) or `587` (STARTTLS) |
   | `SMTP_SECURE` | `1` for 465, `0` for 587 |
   | `SMTP_USER` | `contact@soukelahad.com` |
   | `SMTP_PASS` | *mailbox password* |
   | `CONTACT_TO` | inbox that receives notifications |
   | `CONTACT_FROM` | `contact@soukelahad.com` (must exist on the domain) |

4. Restart the app (touch tmp/restart.txt or the Restart button) and repeat
   the curl test from step 7 — `sent` should now be `true`.

Every submission sends a notification to `CONTACT_TO` (reply-to = visitor)
plus an auto-reply receipt to the visitor. Delivery problems never break
the form: the message is always stored first.

**reCAPTCHA v3** (invisible, no user interaction):

1. Google Admin: https://www.google.com/recaptcha/admin → create a **v3**
   site for `soukelahad.com` (and `www.soukelahad.com`).
2. Copy the two tokens into `.env`:

   | Var | Where from |
   |---|---|
   | `RECAPTCHA_SITE_KEY` | "Site key" (public — also served by `/api/public-config`) |
   | `RECAPTCHA_SECRET_KEY` | "Secret key" (server-side only) |
   | `RECAPTCHA_MIN_SCORE` | optional, default `0.5` |

3. Restart. Both `/api/contact` and `/api/subscribe` now verify the token
   server-side (action `contact` / `subscribe`, score threshold enforced).
   While the keys are empty, verification is skipped — the site works
   before and after adding tokens with zero code changes.

## 9. SEO/GEO checklist after go-live

- Canonicals, hreflang (15 languages + x-default), OG/Twitter tags, JSON-LD
  (`LocalBusiness`, `Article`, FAQ/HowTo) are baked into the prerendered
  pages with `https://soukelahad.com` — nothing to change on the host.
- Google Search Console, Google Analytics 4 and Google Ads setup:
  **[GOOGLE-SERVICES.md](GOOGLE-SERVICES.md)** (verification via
  `GOOGLE_SITE_VERIFICATION` in `.env`, GA4 id via `/admin → Settings`,
  conversion-ready `generate_lead` / `sign_up` events).
- Bing Webmaster Tools → import from GSC → same sitemap.
- `llms.txt` and `robots.txt` at the site root are regenerated with the new
  domain at build time.
- Keep `https://soukelahad.com/llms.txt` fetchable (GEO/answer engines).

## 10. The root .htaccess (server-local)

The app-root `.htaccess` is **not tracked in git** — cPanel's Setup Node.js
App writes and maintains the Passenger block in it, and the auto-update cron
(`git reset --hard`) must never overwrite that file. The repo ships only the
security rules as [`deploy/htaccess-security.conf`](deploy/htaccess-security.conf).

First-time setup (or after restoring from backup):

```bash
cd ~/souk.com
cat deploy/htaccess-security.conf >> .htaccess   # dotfile deny + force-HTTPS
```

Then cPanel → Setup Node.js App → **Stop** → **Start** — the selector injects
its Passenger block into the existing `.htaccess`. From then on, git deploys
never touch it.

## Troubleshooting

| Symptom | Fix |
|---|---|
| 503 / Passenger error page | Wrong startup file, or app root path — check Setup Node.js App; read the app's `stderr.log` in the app root |
| LiteSpeed/Apache 404 on `/api/*` (but static pages load) | The Passenger `.htaccess` block is missing from the app root — happens after replacing the folder via `mv`/re-clone. Re-save the app in **Setup Node.js App** (regenerates it) or recreate the block per `deploy/.htaccess`; also ensure the app root equals the domain's document root |
| Setup Node.js App: `FileNotFoundError … /app-root/.htaccess` | The app root has no `.htaccess` — the selector requires one to manage. Create one (`printf '# souk\n' > .htaccess`, plus `cat deploy/htaccess-security.conf >> .htaccess`), then Start — cPanel injects its Passenger block |
| `touch tmp/restart.txt` fails | The folder is gitignored — `mkdir -p tmp` first (auto-update.sh does this automatically) |
| `/api/health` OK but `/api/itineraries` 500 | DB env vars wrong — check user/password/database name (they must start with `CPANELUSER_`) |
| Login says invalid on first try | Bootstrap creates the admin only when `admin_users` is empty AND both `ADMIN_BOOTSTRAP_*` vars are set |
| Contact form returns `sent:false` | SMTP not configured or wrong credentials — the message is still stored in `contact_messages`; check host/port/secure combination |
| Contact form → 400 `captcha` | `RECAPTCHA_SECRET_KEY` set but the token failed verification — check the site key matches the domain and is a **v3** key |
| Arabic renders as `????` | Database was created without utf8mb4 — re-import `deploy/mysql-schema.sql` |
| Mixed-content warnings | Force-HTTPS .htaccess rule missing |
