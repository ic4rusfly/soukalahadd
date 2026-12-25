# Google services — indexing, analytics, ads

Prerequisites: the site is live on `https://soukelahad.com` (see
[CPANEL-DEPLOY.md](CPANEL-DEPLOY.md)) — all steps below assume that.

> **No personal or team data appears anywhere** — every account/email in
> this guide is a placeholder pattern. Use your own.

---

## A. Google Search Console — get indexed

**A1. Create the property**
1. https://search.google.com/search-console → **Add property**.
2. Prefer **Domain** type (covers `https`, `www`, all subdomains in one
   property): enter `soukelahad.com`.
3. Google shows a **TXT record** — verify via Namecheap:
   Namecheap → Domain List → soukelahad.com → **Advanced DNS** →
   **Add New Record** → Type `TXT`, Host `@`, Value = the long
   `google-site-verification=…` string Google gave you → Save.
   Back in Search Console → **Verify** (DNS can take minutes–1 h).

**Alternative (URL-prefix property):** choose the **HTML tag** method —
copy only the token *inside* `content="…"`, then:
1. Put it in the app root `.env` on cPanel:
   ```ini
   GOOGLE_SITE_VERIFICATION=PASTE-TOKEN-HERE
   ```
2. Rebuild + restart:
   ```bash
   cd ~/soukelahad && npm run build && touch tmp/restart.txt
   ```
   (Or rebuild locally and re-upload the package — the tag is baked into
   the `<head>` of every one of the 846 pages at build time.)
3. Back in Search Console → **Verify**.

> The same meta tag also satisfies **Google Ads site verification** — do
> this once, use it for both.

**A2. Submit the sitemap**
- Search Console → **Sitemaps** → enter `sitemap.xml` → Submit.
- It contains 846 URLs with hreflang alternates for 15 languages
  (+ `x-default`) — Google discovers every language version from it.

**A3. Speed up first indexing**
- **URL Inspection** (top bar) → inspect `https://soukelahad.com/en` →
  **Request indexing**. Repeat for `/fr`, `/ar` and a few key guides.

**A4. What's already handled for you**
- Canonical URLs point at `https://soukelahad.com` on every page.
- hreflang ×15 + x-default in every page's `<head>` and the sitemap
  (Google uses markup for international targeting — no legacy settings).
- `robots.txt` (allows all, links the sitemap), `llms.txt` for AI answer
  engines, JSON-LD structured data (LocalBusiness, Article, FAQ, HowTo,
  Breadcrumb, ContactPage).
- Map mirror (`/app`, `map/robots.txt`) is already noindex-correct.

**A5. Monitor (weekly at first)**
- **Performance** → queries, countries, languages.
- **Pages** (Coverage) → indexed vs excluded; fix anything "Duplicate
  without canonical" (should not happen).
- **Core Web Vitals** — the site is static-first; watch rather than fix.

---

## B. Google Analytics 4 — traffic & geo

**B1. Create the property**
1. https://analytics.google.com → Admin → **Create** → Property.
2. Name: `Souk El Had — soukelahad.com`, time zone **Morocco/Casablanca**,
   currency **MAD** (or your reporting currency).
3. Business info: any; objectives: "Generate leads" / "Drive traffic".
4. **Data streams** → **Web** → URL `https://soukelahad.com` → create.
5. Copy the **Measurement ID** — looks like `G-XXXXXXXXXX`.

**B2. Connect it to the site (no rebuild needed)**
1. Log in to the admin panel: `https://soukelahad.com/admin` (typed URL).
2. **Settings** tab → **GA4 ID** field → paste `G-XXXXXXXXXX` → Save.
3. Reload the public site → App.vue injects the gtag snippet on every
   page automatically (with `anonymize_ip: true` — EU/GDPR friendly).

**B3. Verify**
- GA4 → **Reports → Realtime** → open the site in another tab → you
  should see 1 active user from your country.

**B4. Recommended settings**
- Admin → Data settings → **Data retention** → *Event data retention*:
  **14 months**.
- Enhanced measurement: leave on (page views, scrolls, outbound clicks,
  site search — all useful for a content site).
- Define **Audiences** for Ads later: e.g. "Visited contact page",
  "French speakers" (language dimension), "Europe" (country).

**B5. Geo reporting (built in)**
- Reports → **Demographics → Country/City** — geo is automatic.
- Reports → **Tech & User → Language** — matches your 15-language
  strategy; use it to decide which ad-market landing pages to push.

**B6. Lead events (already implemented)**
The site sends these events when the forms succeed — visible in GA4
Events and ready to import as Ads conversions:
| Event | Trigger |
|---|---|
| `generate_lead` | contact form submitted |
| `sign_up` | newsletter subscription |

---

## C. Google Ads — campaigns, conversions

**C1. Account + site verification**
1. https://ads.google.com → create an account → billing setup.
2. Ads may ask to **verify your website** → use the same
   `GOOGLE_SITE_VERIFICATION` token from step A1 (already in your pages).

**C2. Link GA4 ↔ Google Ads (one-time)**
1. GA4 → Admin → **Product links → Google Ads links** → Link.
2. Select your Ads account → enable **personalized ads** → confirm both
   directions.
3. Ads → Tools → **Conversions → Import → Google Analytics 4** →
   import **`generate_lead`** (primary action) and **`sign_up`**
   (secondary). From now on every contact-form submission is a tracked,
   optimisable conversion.

**C3. Campaign structure (suggested for this site)**
| Campaign | Type | Keywords / audience | Landing page |
|---|---|---|---|
| Brand | Search | `souk el had`, `souk al ahed agadir`, `souk el had hours` | `/{lang}` of the visitor language |
| Market intent | Search | `agadir market`, `agadir souk opening hours`, `what to buy in agadir`, `agadir shopping` | localized guide pages (`/en/map`, `/en/visit`, `/fr/...`) |
| Remarketing | Display / PMax | GA4 audiences from B4 | `/` + `/en/news` |

**C4. Geo + language targeting**
- **Locations:** France, United Kingdom, Germany, Spain, Italy + a
  "people searching for Agadir travel" intent setting (*Presence: people
  in or regularly in* + *search intent* combined where available).
- **Languages:** match each ad group to the landing page language —
  French ads → `/fr` pages, German ads → `/de` pages, etc. Every landing
  page exists in 15 languages already.
- **Local radius:** a radius campaign around Agadir (20–40 km) works for
  tourists already in Morocco.

**C5. Tag your ads (feeds the site's own statistics too)**
Append UTM parameters to every final URL:
```
?utm_source=google&utm_medium=cpc&utm_campaign=brand
```
The site's first-party collector classifies these automatically
(`google-ads` source) — visible in the **Statistics** tab of `/admin`,
independent of GA4/consent.

**C6. Schedule**
- Ad schedule: 08:00–20:00 Morocco time (souk opening hours), all days
  **except Monday** (the souk is closed) — or run Mon ads on the
  history/news pages instead.

**C7. Ads-specific SEO hygiene (done)**
- All landing pages are prerendered static HTML (fast LCP — helps
  Quality Score), each with its own canonical + hreflang set, meta
  description and OG tags. No "shadow domains" — ads point at
  `soukelahad.com` itself.

---

## D. Order of operations (checklist)

1. ☐ Site live on `https://soukelahad.com` (CPANEL-DEPLOY.md).
2. ☐ Search Console property + verification (A1) — DNS TXT easiest.
3. ☐ Submit `sitemap.xml` (A2) + request indexing (A3).
4. ☐ GA4 property → Measurement ID → paste in `/admin → Settings` (B1–B2).
5. ☐ GA4 Realtime shows your visit (B3) — set retention to 14 months (B4).
6. ☐ Google Ads account → link to GA4 (C2) → import `generate_lead`.
7. ☐ Launch first Search campaign with UTMs (C3–C5).
8. ☐ Weekly: Search Console Performance + GA4 acquisition review.
