<?php

declare(strict_types=1);

/**
 * Generated page template — map.
 *
 * Source of truth: source/pages/map.html
 * Regenerate with: npm run build
 *
 * @var array<string, mixed> $page
 * @var \SoukAlAhad\Support\SiteContext $site
 */

?>
<main id="main" class="map-page">
    <section class="page-hero page-width map-intro" aria-labelledby="map-title">
      <div>
        <p class="section-kicker" data-i18n="more.kicker">EXPLORE AGADIR</p>
        <h1 id="map-title" data-map-i18n="map.header">Souk El Had Market Map</h1>
        <p data-map-i18n="map.modelDisclaimer">This is a simple illustration, not a live location map or confirmed walking directions. Check paths and entrances at the market.</p>
      </div>
      <a class="button button--ink" href="/visit/" data-map-i18n="map.backGuide">Back to the visitor guide ↗</a>
    </section>

    <section class="map-workspace page-width" aria-label="Market map and views">
      <div class="map-toolbar" id="view-switch" role="group" aria-label="Choose how to view the market" data-map-i18n-aria="map.viewAria">
        <div class="map-toolbar__switch">
          <button id="show-2d" type="button" aria-pressed="true" data-view="2d" data-map-i18n="map.view2d">Market map</button>
          <button id="show-3d" type="button" aria-pressed="false" data-view="3d" data-map-i18n="map.view3d">Look around</button>
        </div>
      </div>

      <div id="canvas-wrap" class="map-canvas-wrap" aria-label="Interactive illustration of Souk El Had and its market layout" data-map-i18n-aria="map.canvasAria" hidden>
        <div class="map-canvas-glow" aria-hidden="true"></div>
        <div class="map-legend map-legend--overlay" id="legend">
          <h2 data-map-i18n="map.legendTitle">Map colors</h2>
          <div class="map-legend__items">
            <div class="map-legend__item"><span class="map-swatch map-swatch--market" aria-hidden="true"></span><span data-map-i18n="map.legendMarket">Market blocks</span></div>
            <div class="map-legend__item"><span class="map-swatch map-swatch--building" aria-hidden="true"></span><span data-map-i18n="map.legendBuildings">Buildings</span></div>
            <div class="map-legend__item"><span class="map-swatch map-swatch--annex" aria-hidden="true"></span><span data-map-i18n="map.legendAnnex">Annex structures</span></div>
            <div class="map-legend__item"><span class="map-swatch map-swatch--plaza" aria-hidden="true"></span><span data-map-i18n="map.legendPlaza">Open areas</span></div>
          </div>
          <p class="map-legend__hint" data-map-i18n="map.help">Drag to rotate · Scroll to zoom · Right-drag to pan.</p>
        </div>
        <div id="mode-indicator" data-map-i18n="map.modeWaiting">Choose where to start or finish, then click a spot in the market…</div>
        <div id="itin-panel" class="map-route-panel">
          <button class="btn-start" id="btnSetStart" type="button"><span class="route-point route-point--start" aria-hidden="true"></span> <span data-map-i18n="map.setStart">Set start</span></button>
          <button class="btn-end" id="btnSetEnd" type="button"><span class="route-point route-point--end" aria-hidden="true"></span> <span data-map-i18n="map.setEnd">Set end</span></button>
          <button class="btn-go" id="btnFindPath" type="button" data-map-i18n="map.findPath">Find path</button>
          <button class="btn-clear" id="btnClear" type="button" data-map-i18n="map.clear">Clear</button>
          <span id="itin-status" aria-live="polite" data-map-i18n="map.statusInitial">Set start and end points for an illustrative route.</span>
        </div>
      </div>

      <div id="plan-view" class="vector-plan-view">
        <p id="map-fallback" class="map-fallback" hidden data-map-i18n="map.webglFallback">The look-around view is not available. The market map is still here.</p>
        <p id="vector-load-error" class="map-fallback" hidden data-map-i18n="map.vectorError">The market map could not be loaded. Refresh the page to try again.</p>
        <div class="vector-plan-toolbar">
          <p class="vector-plan-toolbar__copy" data-map-i18n="map.planInstruction">Market map · Use + or − to make it larger.</p>
          <div class="vector-plan-toolbar__controls">
            <button type="button" id="plan-zoom-out" aria-label="Zoom out" data-map-i18n-aria="map.zoomOut" title="Zoom out" data-map-i18n-title="map.zoomOut">−</button>
            <span id="plan-zoom-label" aria-live="polite">100%</span>
            <button type="button" id="plan-zoom-in" aria-label="Zoom in" data-map-i18n-aria="map.zoomIn" title="Zoom in" data-map-i18n-title="map.zoomIn">+</button>
            <button type="button" id="plan-zoom-reset" data-map-i18n="map.zoomReset">Reset zoom</button>
          </div>
        </div>
        <div class="plan-viewport" id="plan-viewport">
          <svg id="map-vector" viewBox="0 0 510 530" role="img" aria-label="Illustrated map of the market sections, nearby buildings and open spaces at Souk El Had" data-map-i18n-aria="map.planAlt" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="vector-ground-grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="#eee5d8" stroke-width=".8" /></pattern>
              <filter id="vector-shadow" x="-20%" y="-20%" width="140%" height="150%"><fedropshadow dx="0" dy="2" stdDeviation="2" flood-color="#463b2e" flood-opacity=".16" /></filter>
            </defs>
            <rect x="0" y="0" width="510" height="610" fill="#f4eee3" />
            <rect x="0" y="0" width="510" height="610" fill="url(#vector-ground-grid)" />
            <g id="vector-polygons" filter="url(#vector-shadow)"></g>
          </svg>
        </div>
        <div class="map-legend map-legend--below">
          <div class="map-legend__items">
            <div class="map-legend__item"><span class="map-swatch map-swatch--market" aria-hidden="true"></span><span data-map-i18n="map.legendMarket">Market blocks</span></div>
            <div class="map-legend__item"><span class="map-swatch map-swatch--building" aria-hidden="true"></span><span data-map-i18n="map.legendBuildings">Buildings</span></div>
            <div class="map-legend__item"><span class="map-swatch map-swatch--annex" aria-hidden="true"></span><span data-map-i18n="map.legendAnnex">Annex structures</span></div>
            <div class="map-legend__item"><span class="map-swatch map-swatch--plaza" aria-hidden="true"></span><span data-map-i18n="map.legendPlaza">Open areas</span></div>
          </div>
        </div>
      </div>
      <p class="map-footnote" data-map-i18n="map.planDisclaimer">This map is a simple guide. It may not show every path or entrance, so check your route at the market.</p>
    </section>
  </main>
