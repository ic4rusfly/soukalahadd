<?php

declare(strict_types=1);

/**
 * Generated page template — visit.
 *
 * Source of truth: source/pages/visit.html
 * Regenerate with: npm run build
 *
 * @var array<string, mixed> $page
 * @var \SoukAlAhad\Support\SiteContext $site
 */

?>
<main id="main" class="section-page section-page--visit">
    <div class="section-page__ribbon page-width"><a href="/">SOUK EL HAD <span aria-hidden="true">/</span> AGADIR</a><span class="ribbon-mark" aria-hidden="true"></span></div>
    <section class="section section--visit page-width" id="visit" aria-labelledby="visit-title">
      <div class="section-heading section-heading--split">
        <div>
          <p class="section-kicker"><span>01</span><span data-i18n="visit.kicker">BEFORE YOU GO</span></p>
          <h1 id="visit-title" data-i18n="visit.title">A good visit starts<br />with the little things.</h1>
        </div>
        <p class="section-lede" data-i18n="visit.intro">A few practical details make a sprawling market feel wonderfully manageable. Opening times can shift, so use this as your starting point—not a promise from the gate.</p>
      </div>

      <div class="visit-grid">
        <article class="info-card info-card--hours">
          <div class="card-icon card-icon--sun" aria-hidden="true"></div>
          <p class="card-eyebrow" data-i18n="hours.eyebrow">OPENING RHYTHM</p>
          <h3 data-i18n="hours.title">Pick your day</h3>
          <label class="field-label" for="visit-date" data-i18n="hours.dateLabel">When are you thinking of going?</label>
          <input class="date-input" id="visit-date" type="date" />
          <div class="day-status" id="day-status" aria-live="polite">
            <span class="status-dot" aria-hidden="true"></span>
            <span id="day-status-text" data-i18n="hours.statusLoading">Checking the usual market day…</span>
          </div>
          <p class="small-copy"><strong data-i18n="hours.usualLabel">Usual pattern:</strong> <span data-i18n="hours.usual">Tuesday–Sunday, roughly 09:00–20:00.</span></p>
          <p class="fine-print" data-i18n="hours.note">Monday is the weekly cleaning closure. Hours may change for Ramadan, holidays or local events—confirm on the day.</p>
        </article>

        <article class="info-card info-card--map">
          <div class="card-icon card-icon--pin" aria-hidden="true"></div>
          <p class="card-eyebrow" data-i18n="access.eyebrow">GETTING THERE</p>
          <h3 data-i18n="access.title">Aim for the walls</h3>
          <p class="address-line">Rue 2 Mars<br /><span>Agadir 80090, Morocco</span></p>
          <p class="small-copy address-note" data-i18n="access.addressNote">Public map listings use this search address; check the current map pin before setting out.</p>
          <p class="small-copy" data-i18n="access.text">The market is in central Agadir. Depending on where you stay, you can travel by taxi, bus, car or on foot.</p>
          <a class="arrow-link" href="https://www.google.com/maps/search/?api=1&query=Souk+El+Had+Agadir+Morocco" target="_blank" rel="noopener noreferrer" data-i18n="access.directions">Open directions <span aria-hidden="true">↗</span></a>
        </article>

        <article class="info-card info-card--time">
          <div class="card-icon card-icon--clock" aria-hidden="true"></div>
          <p class="card-eyebrow" data-i18n="time.eyebrow">HOW LONG TO STAY</p>
          <h3 data-i18n="time.title">Let the day breathe</h3>
          <div class="time-stat"><strong>90 min</strong><span data-i18n="time.quick">for a focused first look</span></div>
          <div class="time-stat"><strong>2–3 hrs</strong><span data-i18n="time.slow">to browse, snack and linger</span></div>
          <p class="fine-print" data-i18n="time.note">These are planning suggestions, not a timed tour. The best detour is often the one you didn’t schedule.</p>
        </article>

        <article class="info-card info-card--cash">
          <div class="card-icon card-icon--coin" aria-hidden="true"></div>
          <p class="card-eyebrow" data-i18n="cash.eyebrow">MONEY & COMFORT</p>
          <h3 data-i18n="cash.title">A few things to carry</h3>
          <ul class="check-list">
            <li data-i18n="cash.one">Small Moroccan-dirham notes; card acceptance is limited.</li>
            <li data-i18n="cash.two">Comfortable shoes, water and a zipped day bag.</li>
            <li data-i18n="cash.three">A photo of your entrance or any sign, plus a simple meet-up point.</li>
          </ul>
          <p class="fine-print" data-i18n="cash.note">Access and surfaces vary inside. If step-free access matters, check your preferred entrance locally before travelling.</p>
        </article>
      </div>
    </section>
    <nav class="section-page__next page-width" aria-label="Continue exploring" data-i18n-aria="home.continueAria">
      <a href="/#guide-pages" class="text-link"><span data-i18n="home.backGuide">Back to all guide pages</span><span aria-hidden="true">↗</span></a>
      <a class="button button--ink button--compact" href="/map/"><span data-i18n="more.openMap">Open the market map</span></a>
    </nav>
  </main>
