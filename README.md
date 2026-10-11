# Souk El Had visitor guide

A responsive, independent guide to Souk El Had in Agadir, Morocco. The design and wording are shared across the home page, visitor pages, market map, regional guides and privacy pages. It adapts to phones, tablets and desktop screens.

## Visitor pages

- `/visit/` — opening patterns, how to get there and what to bring.
- `/planner/` — make and save a flexible visit plan.
- `/market/` — browse market ideas and keep a local shortlist.
- `/map/` — use a simple market map or look around in 3D.
- `/wayfinding/` — keep a personal reminder of the entrance you use.
- `/field-notes/` — respectful visiting tips and a small Darija phrase list.
- `/faq/` — answers to common visitor questions.
- `/explore/` — background on the souk, Agadir, regional culture and nearby places.
- `/privacy/` and `/terms/` — privacy policy and terms of use.

The visitor pages, market map, long-form history and regional articles, privacy policy and terms are translated into English, French, Moroccan Arabic, Spanish, German and Italian. Arabic uses right-to-left layout and a locally hosted Arabic font.

## Design and technology

- **HTML, CSS and JavaScript** power the visitor pages and interactive tools.
- **Tailwind CSS** is built locally from `src/tailwind.css`; the published `tailwind.css` file contains only the utilities used by the site. The editorial layout and responsive theme are in `styles.css`.
- **PHP** handles the first-party privacy-choice cookie and serves host-aware `sitemap.xml` and `robots.txt` responses. `router.php` makes those routes available with PHP's built-in development server; `.htaccess` does the same on Apache.
- DM Sans, Playfair Display and Noto Sans Arabic are served locally from `assets/fonts/`; the site makes no third-party font requests.

The home-page illustration is built in the browser from local market outlines. It moves gently, can be turned by dragging, respects reduced-motion settings and has a drawn fallback when 3D rendering is unavailable. The market map starts with a redraw made from local outline data; it does not display the old raster plan. The optional 3D view is an illustration, not a measured survey or walking directions.

Saved language, market ideas, visit plans and entrance reminders stay in the visitor's browser. The site does not use advertising or analytics cookies. The only cookie is a first-party preference cookie used to remember the privacy notice choice. See `/privacy/` for details.

## Run locally

Requirements: Node.js 18 or later and PHP 8 or later.

```sh
npm ci
npm run build
npm run serve
```

Open `http://localhost:8080`. `npm run build` copies the licensed font files from the installed packages and compiles Tailwind CSS. `npm run css:watch` rebuilds the utility stylesheet while you work. PHP is needed for the privacy-choice endpoint and the dynamic sitemap/robots responses. The guide pages and visitor tools can also be served as static files; on a static host, set `SITE_URL` to the actual public address and run `npm run seo:static` during deployment to generate populated `sitemap.xml` and `robots.txt`. The privacy notice includes a browser-based fallback.

For Apache hosting, enable PHP and `mod_rewrite`; `.htaccess` adds safe defaults, security headers and the `sitemap.xml`, `robots.txt` and privacy-choice routes. Set the server environment variable `SITE_URL` to the canonical public address when the production hostname is known; the sitemap includes each page’s last-modified date and the robots response points to that sitemap. If `SITE_URL` is not set, the PHP routes use the configured virtual-host name. No production hostname is hard-coded in this repository, so do not publish a static sitemap or canonical URL with a placeholder address.

## History media and privacy

The history article uses two unchanged 1930 photographs by Emile Bouvier under CC BY-SA 3.0. Their captions link to the source records and license; full credits are in `assets/history/ATTRIBUTION.md`. A 1960 U.S. Air Force rescue photograph is withheld because the available public-domain declaration is limited to the United States. Creator-made YouTube walking tours are linked and loaded in the privacy-enhanced player only after a visitor chooses Load video; details appear in the privacy policy.

## Accuracy and visitor safety

Visitor facts are based on [Visit Agadir's Souk El Had page](https://visitagadir.com/en/destinations/souk-el-had-the-big-market/), which describes a market of more than 13 hectares, over 3,000 shops and 13 gates, and notes the usual Monday cleaning closure. Opening hours are approximate and public listings can differ; check locally, especially during Ramadan, holidays or local events.

The map and any example route are only for orientation. Confirm entrances, accessibility, current walking routes and transport locally. A saved entrance number is a personal reminder, not an official gate directory. Advice about products and shopping is general; availability, materials and prices vary by seller.

## Main files

- `index.html`, `styles.css`, `tailwind.css`, `src/tailwind.css` — home page, responsive theme and compiled Tailwind utilities.
- `site-shell.js`, `site-consent.js`, `app.js`, `locales-extra.js` — shared navigation, privacy notice and visitor-page interactions/translations.
- `hero-model.js` — animated home-page illustration.
- `map/` — translated market map and optional 3D view; `map/data/` contains the local outline information.
- `privacy/`, `terms/`, `api/cookie-consent.php` — policy pages and first-party privacy preference.
- `history/`, `assets/history/` — the sourced history article, authentic archival photos and attribution record.
- `video-embed.js` — click-to-load, privacy-enhanced YouTube players.
- `sitemap.php`, `robots.php`, `scripts/generate-static-seo.mjs`, `sitemap.xml`, `robots.txt`, `.htaccess` — search and Apache configuration.
- `assets/fonts/` — locally hosted fonts and their open-font licenses.
