<?php

declare(strict_types=1);

/**
 * Generated page template — wayfinding.
 *
 * Source of truth: source/pages/wayfinding.html
 * Regenerate with: npm run build
 *
 * @var array<string, mixed> $page
 * @var \SoukAlAhad\Support\SiteContext $site
 */

?>
<main id="main" class="section-page section-page--wayfinding">
    <div class="section-page__ribbon page-width"><a href="/">SOUK EL HAD <span aria-hidden="true">/</span> AGADIR</a><span class="ribbon-mark" aria-hidden="true"></span></div>
    <section class="wayfinding-section" id="navigate" aria-labelledby="navigate-title">
      <div class="wayfinding-wrap page-width">
        <div class="wayfinding-copy">
          <p class="section-kicker section-kicker--light"><span>05</span><span data-i18n="navigate.kicker">FIND YOUR WAY BACK</span></p>
          <h1 id="navigate-title" data-i18n="navigate.title">Thirteen gates.<br />One easy anchor.</h1>
          <p data-i18n="navigate.intro">The market is big enough to enjoy getting a little lost. Photograph your entrance and any sign, agree on a meet-up point, and return the way you came.</p>
          <a class="button button--paper" href="https://www.google.com/maps/search/?api=1&query=Souk+El+Had+Agadir+Morocco" target="_blank" rel="noopener noreferrer"><span data-i18n="navigate.map">Open the map outside</span><span aria-hidden="true">↗</span></a>
          <p class="wayfinding-small" data-i18n="navigate.mapNote">The pin opens an external map. Inside the market, follow current signs and use a photo or landmark to find your entrance again.</p>
        </div>
        <div class="gate-tool">
          <div class="gate-tool__top"><span class="gate-tool__mark" aria-hidden="true"></span><div><p class="card-eyebrow" data-i18n="gate.eyebrow">SET A MEET-UP POINT</p><h3 data-i18n="gate.title">Save an entrance reminder</h3></div></div>
          <p class="gate-helper" data-i18n="gate.help">If your entrance displays a number, choose it here. This is a personal reminder—not an official gate directory or a map of market sections.</p>
          <div class="gate-grid" id="gate-grid" role="group" aria-label="Choose a gate number for your own reminder" data-i18n-aria="gate.selectAria"></div>
          <div class="gate-reminder" aria-live="polite"><span class="gate-reminder__dot"></span><p id="gate-reminder-text" data-i18n="gate.empty">Save a posted gate number here, or use a photo or landmark as your reminder.</p></div>
          <button class="quiet-button gate-clear" id="clear-gate" type="button" data-i18n="gate.clear">Clear entrance reminder</button>
        </div>
      </div>
    </section>
    <nav class="section-page__next page-width" aria-label="Continue exploring" data-i18n-aria="home.continueAria">
      <a href="/#guide-pages" class="text-link"><span data-i18n="home.backGuide">Back to all guide pages</span><span aria-hidden="true">↗</span></a>
      <a class="button button--ink button--compact" href="/map/"><span data-i18n="more.openMap">Open the market map</span></a>
    </nav>
  </main>
