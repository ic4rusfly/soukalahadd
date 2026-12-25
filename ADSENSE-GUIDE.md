# Google AdSense — monetizing soukelahad.com

> Not Google Ads (buying traffic) — **AdSense** (Google pays you to show ads
> on your pages). Full account-side walkthrough below; the site-side code is
> already wired and activates with one `.env` variable.

---

## 1. Prerequisites (policy — read before applying)

- Site is **live on your own domain** (`https://soukelahad.com`) with
  working pages — not `vercel.app` (AdSense requires owned domains).
- **Privacy policy** — present at `/en/privacy` (+14 languages) and it now
  contains the required **Advertising disclosure** section.
- **Enough original content** — 80+ unique articles/pages in place. Keep
  adding; sites with thin content get rejected.
- No policy-violating content (the guide is travel content — fine).
- You must be **18+** and control the domain/DNS.

## 2. Apply

1. https://adsense.google.com → **Get started**.
2. Site: `soukelahad.com`, select your country, accept terms.
3. AdSense asks you to **verify site ownership** and place the ad code —
   this build handles both (steps 3–4 below).

## 3. Wire the site (after you have the publisher id)

Your publisher id looks like `ca-pub-1234567890123456` (shown top-right in
AdSense, "Sites → your site → ad code").

On the cPanel server:

1. Edit the app root `.env`:
   ```ini
   ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
   ```
2. Rebuild (bakes the loader into all 846 page heads + generates `ads.txt`):
   ```bash
   cd ~/souk.com            # your application root
   npm run build
   touch tmp/restart.txt    # restart Passenger
   ```
3. Verify:
   - view-source of `https://soukelahad.com/en` → contains
     `pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-…`
     and `<meta name="google-adsense-account" content="ca-pub-…">`
   - `https://soukelahad.com/ads.txt` →
     `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`

> While `ADSENSE_CLIENT` is empty, nothing ad-related is loaded anywhere —
> safe before approval, and it never shows on `/admin`.

## 4. In the AdSense dashboard

1. **Home** → wait for review ("in progress" usually 1–14 days). The
   crawler reads your pages — nothing else to do.
2. Once approved → **Sites** → soukelahad.com shows "Ready".
3. Choose your placements:
   - **Auto ads** (recommended first): Ads → By site → enable "Auto ads".
     Google inserts and optimizes units automatically. Tune formats later.
   - **Manual units**: Ads → By ad unit → create "Display" units → copy
     each **slot id** (the `data-ad-slot` number). The site already ships
     an in-article slot component (`AdSlot.vue`) placed at the end of every
     article and post — pass your slot ids there and rebuild.
4. **Ads.txt** — after approval, confirm AdSense's "Sites → ads.txt"
   status turns green (the file from step 3 is already live).

## 5. Payments setup

1. **Payments → Add payment address** — your real details.
2. **Verify your identity** (upload ID in Payments → Verification).
3. **Address (PIN) verification**: when earnings exceed €10/$10, Google
   mails a PIN letter to your payment address; enter it in AdSense.
   (Takes 2–4 weeks by post — plan ahead.)
4. Payment threshold: **€70 / $100**; methods: bank transfer / wire
   depending on country.

## 6. Policy checklist (keep account safe)

- ☐ Never click your own ads; don't ask anyone to.
- ☐ Keep the privacy policy + ads disclosure (done — do not remove).
- ☐ No traffic buying/bots (also poisons your GA4 stats).
- ☐ Content stays original (already true) — no scraped text.
- ☐ Don't place ads on pages with no content (auto ads handles this).
- ☐ Respect the "Sales of counterfeit items / gambling" content rules
  (not applicable to a visitor guide).

## 7. Troubleshooting

| Symptom | Fix |
|---|---|
| "Unauthorised stock content" rejection | Add more original articles (80+ exist — keep growing) |
| Site stuck "in progress" > 3 weeks | Check view-source for the loader (step 3), then re-request review in Sites |
| ads.txt "unauthorised" in dashboard | `ADSENSE_CLIENT` was empty at build time — set it and rebuild |
| Blank ad units | Slot id wrong, or ads blocked by an extension; test in private window |
| Earnings flat | Enable Auto ads + check viewability; tourist content peaks Nov–Apr (Agadir season) |
