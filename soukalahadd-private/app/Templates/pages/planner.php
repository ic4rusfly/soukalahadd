<?php

declare(strict_types=1);

/**
 * Generated page template — planner.
 *
 * Source of truth: source/pages/planner.html
 * Regenerate with: npm run build
 *
 * @var array<string, mixed> $page
 * @var \SoukAlAhad\Support\SiteContext $site
 */

?>
<main id="main" class="section-page section-page--planner">
    <div class="section-page__ribbon page-width"><a href="/">SOUK EL HAD <span aria-hidden="true">/</span> AGADIR</a><span class="ribbon-mark" aria-hidden="true"></span></div>
    <section class="planner-section" id="planner" aria-labelledby="planner-title">
      <div class="planner-wrap page-width">
        <div class="section-heading section-heading--light section-heading--split">
          <div>
            <p class="section-kicker section-kicker--light"><span>02</span><span data-i18n="planner.kicker">MAKE IT YOURS</span></p>
            <h1 id="planner-title" data-i18n="planner.title">Your kind of<br />market day.</h1>
          </div>
          <p class="section-lede" data-i18n="planner.intro">Choose a pace and a few curiosities. We’ll shape a gentle route you can save to this device—no account, no rigid tour.</p>
        </div>

        <div class="planner-panel">
          <form class="planner-controls" id="planner-form">
            <div class="planner-date-field">
              <label class="field-label" for="visit-date" data-i18n="hours.dateLabel">When are you thinking of going?</label>
              <input class="date-input" id="visit-date" type="date" />
              <div class="day-status" id="day-status" aria-live="polite"><span class="status-dot" aria-hidden="true"></span><span id="day-status-text" data-i18n="hours.statusLoading">Checking the usual market day…</span></div>
              <p class="fine-print" data-i18n="hours.note">Monday is the weekly cleaning closure. Hours may change; confirm locally.</p>
            </div>
            <fieldset class="planner-fieldset">
              <legend class="control-label" data-i18n="planner.durationLabel">How much time have you got?</legend>
              <div class="duration-options">
                <label class="duration-option"><input type="radio" name="duration" value="45" /><span><strong>45</strong><small data-i18n="planner.minutes">MIN</small></span></label>
                <label class="duration-option"><input type="radio" name="duration" value="90" checked /><span><strong>90</strong><small data-i18n="planner.minutes">MIN</small></span></label>
                <label class="duration-option"><input type="radio" name="duration" value="180" /><span><strong>2–3</strong><small data-i18n="planner.hours">HRS</small></span></label>
              </div>
            </fieldset>

            <fieldset class="planner-fieldset planner-fieldset--interests">
              <legend class="control-label" data-i18n="planner.interestLabel">What are you curious about?</legend>
              <div class="interest-options">
                <label class="interest-option"><input type="checkbox" name="interest" value="spices" checked /><span data-i18n="interest.spices">Spices & pantry</span></label>
                <label class="interest-option"><input type="checkbox" name="interest" value="crafts" checked /><span data-i18n="interest.crafts">Craft & keepsakes</span></label>
                <label class="interest-option"><input type="checkbox" name="interest" value="argan" /><span data-i18n="interest.argan">Argan & care</span></label>
                <label class="interest-option"><input type="checkbox" name="interest" value="food" /><span data-i18n="interest.food">A little something to eat</span></label>
                <label class="interest-option"><input type="checkbox" name="interest" value="textiles" /><span data-i18n="interest.textiles">Textiles & everyday finds</span></label>
              </div>
            </fieldset>

            <div class="planner-controls__bottom">
              <p class="planner-hint" data-i18n="planner.hint">Leave space for something you didn’t come looking for.</p>
              <button class="button button--saffron" id="build-plan" type="submit"><span data-i18n="planner.build">Shape my route</span><span aria-hidden="true">↗</span></button>
            </div>
          </form>

          <section class="itinerary-card" aria-labelledby="itinerary-title" aria-live="polite">
            <div class="itinerary-topline"><span class="itinerary-badge" data-i18n="planner.yourRoute">YOUR LITTLE ROUTE</span><span class="itinerary-total" id="itinerary-total">90 min</span></div>
            <h3 id="itinerary-title" tabindex="-1" data-i18n="planner.outputTitle">A good route is a loose one.</h3>
            <p class="itinerary-intro" id="itinerary-intro" data-i18n="planner.outputIntro">Use the gates as anchors, not finish lines. Here’s a simple plan for your chosen pace.</p>
            <ol class="itinerary-steps" id="itinerary-steps"></ol>
            <div class="itinerary-actions">
              <button class="button button--ink button--compact" type="button" id="save-plan"><span data-i18n="planner.save">Save this plan</span><span class="button-icon button-icon--save" aria-hidden="true"></span></button>
              <button class="button button--outline-light button--compact" type="button" id="share-plan"><span data-i18n="planner.share">Copy / share</span><span aria-hidden="true">↗</span></button>
            </div>
            <p class="saved-note" id="saved-note" data-i18n="planner.savedNote">Your saved plan stays on this device.</p>
          </section>
        </div>
      </div>
    </section>
    <nav class="section-page__next page-width" aria-label="Continue exploring" data-i18n-aria="home.continueAria">
      <a href="/#guide-pages" class="text-link"><span data-i18n="home.backGuide">Back to all guide pages</span><span aria-hidden="true">↗</span></a>
      <a class="button button--ink button--compact" href="/map/"><span data-i18n="more.openMap">Open the market map</span></a>
    </nav>
  </main>
