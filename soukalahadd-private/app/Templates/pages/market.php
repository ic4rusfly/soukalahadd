<?php

declare(strict_types=1);

/**
 * Generated page template — market.
 *
 * Source of truth: source/pages/market.html
 * Regenerate with: npm run build
 *
 * @var array<string, mixed> $page
 * @var \SoukAlAhad\Support\SiteContext $site
 */

?>
<main id="main" class="section-page section-page--market">
    <div class="section-page__ribbon page-width"><a href="/">SOUK EL HAD <span aria-hidden="true">/</span> AGADIR</a><span class="ribbon-mark" aria-hidden="true"></span></div>
    <section class="section section--finds page-width" id="finds" aria-labelledby="finds-title">
      <div class="section-heading section-heading--split">
        <div>
          <p class="section-kicker"><span>03</span><span data-i18n="finds.kicker">A FEW GOOD FINDS</span></p>
          <h1 id="finds-title" data-i18n="finds.title">Follow a colour.<br />Follow a smell.</h1>
        </div>
        <p class="section-lede" data-i18n="finds.intro">The souk is a working market, full of the ordinary and the lovely. Browse by curiosity, compare a few stalls, and save ideas for later.</p>
      </div>

      <div class="filter-bar" role="group" aria-label="Filter market ideas" data-i18n-aria="filter.aria">
        <button class="filter-chip is-active" type="button" data-filter="all" aria-pressed="true" data-i18n="filter.all">Everything</button>
        <button class="filter-chip" type="button" data-filter="taste" aria-pressed="false" data-i18n="filter.taste">Taste & scent</button>
        <button class="filter-chip" type="button" data-filter="craft" aria-pressed="false" data-i18n="filter.craft">Craft & home</button>
        <button class="filter-chip" type="button" data-filter="wear" aria-pressed="false" data-i18n="filter.wear">Wear & carry</button>
        <span class="saved-count" id="saved-count" aria-live="polite"></span>
      </div>

      <div class="finds-grid" id="finds-grid"></div>

      <div class="saved-shelf" id="saved-shelf" hidden>
        <div class="saved-shelf__heading"><div><p class="card-eyebrow" data-i18n="saved.eyebrow">YOUR SHORTLIST</p><h3 data-i18n="saved.title">Saved for your wander</h3></div><button class="quiet-button" id="clear-saved" type="button" data-i18n="saved.clear">Clear all</button></div>
        <div class="saved-list" id="saved-list"></div>
      </div>
    </section>
    <nav class="section-page__next page-width" aria-label="Continue exploring" data-i18n-aria="home.continueAria">
      <a href="/#guide-pages" class="text-link"><span data-i18n="home.backGuide">Back to all guide pages</span><span aria-hidden="true">↗</span></a>
      <a class="button button--ink button--compact" href="/map/"><span data-i18n="more.openMap">Open the market map</span></a>
    </nav>
  </main>
<?php if (!empty($shops)): ?>
  <section class="section section--shops page-width" aria-labelledby="shops-title">
    <div class="section-heading section-heading--split">
      <div>
        <p class="section-kicker"><span>04</span><span>VERIFIED LISTINGS</span></p>
        <h2 id="shops-title">Shops we could verify</h2>
      </div>
      <p class="section-lede">A listing appears here only when it has a current public source, an explicit permission record and a verification inside the last 365 days. This guide never invents merchants.</p>
    </div>
    <ul class="shop-list">
      <?php foreach ($shops as $shop): ?>
        <?php $label = (string) ($shop['translation']['name'] ?? $shop['name'] ?? ''); ?>
        <?php $blurb = (string) ($shop['translation']['description'] ?? ''); ?>
        <li class="shop-card">
          <h3 class="shop-card__name"><?= \SoukAlAhad\Support\Html::escape($label) ?></h3>
          <?php if ($blurb !== ''): ?><p class="shop-card__description"><?= \SoukAlAhad\Support\Html::escape($blurb) ?></p><?php endif; ?>
          <p class="shop-card__meta">
            <?php if ((string) $shop['category'] !== ''): ?><span><?= \SoukAlAhad\Support\Html::escape((string) $shop['category']) ?></span><?php endif; ?>
            <?php if ((string) $shop['city'] !== ''): ?><span><?= \SoukAlAhad\Support\Html::escape((string) $shop['city']) ?></span><?php endif; ?>
          </p>
          <p class="shop-card__source">
            <a href="<?= \SoukAlAhad\Support\Html::escape((string) $shop['source_url']) ?>" target="_blank" rel="noopener noreferrer">Public source</a>
            <span>Verified <?= \SoukAlAhad\Support\Html::escape(substr((string) $shop['verified_at'], 0, 10)) ?></span>
          </p>
        </li>
      <?php endforeach; ?>
    </ul>
  </section>
<?php endif; ?>

