# Souk El Had visitor guide

A responsive, independent visitor guide to Souk El Had in Agadir, Morocco. The
design and wording are shared across the home page, visitor pages, market map,
regional guides and privacy pages. It adapts to phones, tablets and desktop
screens.

The site runs on a small public PHP front controller. The application itself —
routes, page templates, admin area, migrations, seeds and configuration — lives
in a private PHP/MySQL folder **outside the document root**, so nothing that
talks to the database can be downloaded over HTTP.

## Visitor pages

| Address | What it covers |
| --- | --- |
| `/` | Home page with the rotating 3D market illustration |
| `/visit/` | Opening patterns, how to get there, what to bring |
| `/planner/` | Make and keep a flexible visit plan |
| `/market/` | Market ideas and a local shortlist; verified shop listings |
| `/map/` | Simple 2D market plan and optional 3D illustration |
| `/wayfinding/` | A personal reminder of the entrance you use |
| `/field-notes/` | Respectful visiting tips and a small Darija phrase list |
| `/faq/` | Answers to common visitor questions |
| `/explore/` | Background on the souk, Agadir, culture and nearby places |
| `/souk/`, `/history/`, `/culture/`, `/agriculture/`, `/nearby/` | CMS articles, seeded from sourced material |
| `/privacy/`, `/terms/` | Privacy policy and terms of use |
| `/admin/` | The private admin area — reached by typing the address, never linked |

Every page, article, Market, admin, API, robots, sitemap and ads request is
routed through `public/index.php` into the private PHP router. Only static
assets in `public/assets/` and uploaded images in `public/uploads/` are served
directly by the web server.

The guide is translated into English, French, Moroccan Arabic, Spanish, German
and Italian. Arabic uses right-to-left layout and a locally hosted Arabic font.
Articles are rendered in the requested language by the server; the language
switcher keeps working client-side afterwards.

## Layout — which folder goes where

**Production uploads the *contents* of `public/` into `public_html/`, and the
*contents* of `soukalahadd-private/` into a sibling folder outside the document
root.** Do not create `public_html/public/`.

```
/home/account/
├── public_html/            ← upload the CONTENTS of public/ here
│   ├── index.php           ← the front controller
│   ├── .htaccess           ← rewrite rules and security headers
│   ├── assets/            ← css, js, fonts, map data, images (built)
│   └── uploads/           ← images added in the admin area
└── soukalahadd-private/    ← upload the CONTENTS of soukalahadd-private/ here
    ├── app/               ← Autoloader, Support, Http, Services, Repositories, Controllers, Templates
    ├── config/            ← config.php (never uploaded into public_html)
    ├── migrations/        ← database schema
    ├── seeds/             ← ad placements, article content, admin-account helper
    ├── routes/            ← route table
    ├── bin/console.php    ← migrate, seed, user:create, cleanup, list
    └── storage/           ← sqlite (local only), logs, sessions, cache
```

`public/index.php` finds the private folder through the `SOUK_PRIVATE_PATH`
environment variable, or by falling back to the sibling `../soukalahadd-private`
guess that the layout above produces. Nothing else needs editing.

Nothing in `soukalahadd-private/` may ever be placed inside `public_html`: it
contains the database credentials, the migration and seed files, the admin
templates and the audit log.

## Deploying on cPanel

1. **Create the MySQL database.** In cPanel open *MySQL® Databases*, create a
   database and a user, add the user to the database with **All Privileges**,
   and note the database name, user name and password.
2. **Create the private folder.** In *File Manager*, create
   `soukalahadd-private` next to `public_html` (that is, in the account home
   directory, not inside `public_html`).
3. **Upload the public files.** Upload the **contents** of `public/` — not the
   folder itself — into `public_html/`. After the upload, `public_html/index.php`
   must exist and there must be no `public_html/public/` directory.
4. **Upload the private files.** Upload the **contents** of
   `soukalahadd-private/` into the `soukalahadd-private` folder created in
   step 2.
5. **Configure the app.** Copy `soukalahadd-private/config/config.example.php`
   to `soukalahadd-private/config/config.php` and fill in the MySQL credentials,
   the site base URL and the admin login settings. `config.php` is the only
   file you edit on the server; it is ignored by Git.
6. **Set the PHP version.** In cPanel *Select PHP Version* (or *MultiPHP
   Manager*) choose PHP 8.1 or newer and make sure the `pdo_mysql`, `mbstring`,
   `json`, `session` and `fileinfo` extensions are enabled.
7. **Point the app at the private folder (optional).** If you did not use the
   sibling-folder layout, set `SOUK_PRIVATE_PATH` to the absolute path of the
   private folder (for example in `public_html/.htaccess` with
   `SetEnv SOUK_PRIVATE_PATH /home/account/soukalahadd-private`, or in the
   cPanel PHP settings).
8. **Build the database.** Run the console commands over SSH, or use a cPanel
   *Terminal* / *Cron Job*:

   ```sh
   cd ~/soukalahadd-private
   php bin/console.php migrate
   php bin/console.php seed
   php bin/console.php user:create you@example.com "Your name"
   ```

   `user:create` prints a generated password once — store it in a password
   manager immediately. Alternatively set `SOUK_ADMIN_EMAIL` and
   `SOUK_ADMIN_PASSWORD` in the environment before `seed` and the seed will
   create the first account. No credentials are stored in this repository.
9. **Sign in.** Type `https://your-domain/admin/` directly. There is no link to
   the admin area anywhere on the public site.
10. **Set the retention cleanup (optional).** Add a daily cPanel cron job:
    `php /home/account/soukalahadd-private/bin/console.php cleanup`.

The `.htaccess` file in `public/` already sends the security headers, blocks
direct access to `uploads/` PHP execution, and routes everything except real
files to `index.php`.

## Admin area

- Reached only by typing `/admin/`; no navigation link, and the login screen is
  `noindex, nofollow`.
- Passwords are hashed with the strongest algorithm the host supports
  (argon2id when available, bcrypt otherwise).
- Sessions are server-side, with an idle timeout, hardened cookies
  (`HttpOnly`, `Secure`, `SameSite=Strict`) and session-id regeneration on login.
- Every form carries a CSRF token that is checked on submission.
- Failed logins are rate limited and recorded; sign-ins, sign-outs and every
  content change are written to the audit log.
- CRUD for articles, shops and images, plus ad placement management and a
  retention-cleanup action.
- Article bodies are cleaned with an HTML allow-list, so no script, inline
  event handler or `javascript:` URL can be stored.

### Shops are never invented

A shop listing is only published when **all** of the following are true:

1. it has a current `https://` source a person can check, recorded with the date
   it was checked (within 365 days),
2. an explicit permission record exists with the date it was granted, and
3. it was verified within the last 365 days.

The policy is enforced when the shop is saved **and** again when the public API
and the Market page read the database, so a stale or hand-edited row cannot
reach visitors. The seed ships **zero** shop records on purpose.

## Build inputs (never uploaded)

These files are source and build inputs. They are **not** deployed:

- `source/` — page HTML, Tailwind input, JavaScript modules, map data, fonts,
  archival images and their attribution. `npm run build` turns this into the
  contents of `public/` and into the PHP templates and article seeds.
- `scripts/` — `build-templates.mjs` (HTML → PHP templates + article seeds),
  `build-public.mjs` (assets → `public/assets/`), `copy-fonts.mjs`,
  `preview-server.mjs`.
- `tailwind.config.js`, `package.json`, `package-lock.json`.
- `soukalahadd-private/migrations/` and `soukalahadd-private/seeds/` are build
  and setup inputs for the **private** folder; they are never published.

Build commands:

```sh
npm ci
npm run build        # fonts → templates → css → public assets
npm run css:watch    # rebuild Tailwind while editing
npm run preview      # static preview of the front end on port 4173
```

## Run locally

Requirements: Node.js 18 or later, and PHP 8.1 or later with `pdo_mysql` (or
`pdo_sqlite` for a quick local run) for the application.

```sh
npm ci
npm run build
cp soukalahadd-private/config/config.example.php soukalahadd-private/config/config.php
# edit config.php — set the database driver and credentials
php soukalahadd-private/bin/console.php migrate
php soukalahadd-private/bin/console.php seed
php soukalahadd-private/bin/console.php user:create you@example.test "Local admin"
php -S localhost:4173 -t public
```

Open `http://localhost:4173/`. `npm run preview` starts a static preview that
serves the built assets and the source pages; it cannot execute PHP, so admin
and API routes are reported rather than faked.

## Technology

- **PHP 8.1+** front controller, router, templates and admin; no framework and
  no Composer dependency.
- **MySQL/MariaDB** for the CMS: articles and translations, shops and
  translations, images, ad placements, consent records, audit log, login
  attempts.
- **Tailwind CSS** built locally from `source/tailwind.css`; the editorial
  layout and responsive theme are in `source/assets/css/styles.css`.
- **Three.js** is vendored locally for the home-page illustration and the
  optional 3D market view; there are no third-party requests.
- DM Sans, Playfair Display and Noto Sans Arabic are served locally from
  `public/assets/fonts/`.

The home-page illustration is built in the browser from local market outlines.
It moves gently, can be turned by dragging, respects reduced-motion settings and
has a drawn fallback when 3D rendering is unavailable. The market map starts
with a redraw made from local outline data; the optional 3D view is an
illustration, not a measured survey or walking directions.

Saved language, market ideas, visit plans and entrance reminders stay in the
visitor's browser. The site does not use advertising or analytics cookies. The
only cookie is a first-party preference cookie used to remember the privacy
notice choice. See `/privacy/` for details.

## Search, advertising and legal

- `/sitemap.xml` is generated from the live database, so a newly published
  article appears without a rebuild.
- `/robots.txt` disallows `/admin/` and `/api/` and points at the sitemap.
- `/ads.txt` exists and deliberately contains **no** publisher record until one
  is supplied; set `ads.publisher_id` in `config.php` to publish one.
- `/privacy/` and `/terms/` are ordinary guide pages, kept in the database-free
  page templates.
- Retention cleanup removes audit rows, consent records and login attempts older
  than the configured windows.

## History media and privacy

The history article uses two unchanged 1930 photographs by Émile Bouvier under
CC BY-SA 3.0. Their captions link to the source records and license; full
credits are in `source/assets/history/ATTRIBUTION.md`. A 1960 U.S. Air Force
rescue photograph is withheld because the available public-domain declaration is
limited to the United States. Creator-made YouTube walking tours are linked and
loaded in the privacy-enhanced player only after a visitor chooses *Load video*;
details appear in the privacy policy.

## Accuracy and visitor safety

Visitor facts are based on [Visit Agadir's Souk El Had page](https://visitagadir.com/en/destinations/souk-el-had-the-big-market/),
which describes a market of more than 13 hectares, over 3,000 shops and 13
gates, and notes the usual Monday cleaning closure. Opening hours are
approximate and public listings can differ; check locally, especially during
Ramadan, holidays or local events.

The map and any example route are only for orientation. Confirm entrances,
accessibility, current walking routes and transport locally. A saved entrance
number is a personal reminder, not an official gate directory. Advice about
products and shopping is general; availability, materials and prices vary by
seller. No merchant is listed without a verifiable source, permission and a
recent verification.

## Main files

**Deployed into `public_html/`**

- `public/index.php` — front controller; resolves the private folder and boots
  the application.
- `public/.htaccess` — rewrite rules, security headers, upload protection.
- `public/assets/` — built CSS, JavaScript, fonts, map data and images.
- `public/uploads/` — images uploaded in the admin area.

**Deployed outside the document root**

- `soukalahadd-private/app/` — Autoloader, `Support`, `Http`, `Policies`,
  `Services`, `Repositories`, `Controllers` and `Templates`.
- `soukalahadd-private/routes/web.php` — the public and admin route table.
- `soukalahadd-private/migrations/0001_create_core_tables.php` — the schema.
- `soukalahadd-private/seeds/` — ad placements, article content and the
  admin-account helper.
- `soukalahadd-private/bin/console.php` — `migrate`, `seed`, `user:create`,
  `cleanup`, `list`.
- `soukalahadd-private/config/config.example.php` — copy to `config.php`.

**Source and build inputs**

- `source/pages/*.html` — the 17 authored pages (12 fixed pages and 5 articles).
- `source/assets/` — CSS, JavaScript, map data, fonts, images, archival photos.
- `source/tailwind.css`, `tailwind.config.js` — the Tailwind input.
- `scripts/` — the build and preview scripts.
