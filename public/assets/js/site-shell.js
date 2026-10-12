(() => {
  'use strict';

  const root = document.body.dataset.root ?? './';
  const path = window.location.pathname.replace(/index\.html$/, '').replace(/\/$/, '');
  const routes = [
    { path: '/visit', href: 'visit/', key: 'nav.visit' },
    { path: '/planner', href: 'planner/', key: 'nav.planner' },
    { path: '/market', href: 'market/', key: 'nav.finds' },
    { path: '/map', href: 'map/', key: 'nav.map' },
    { path: '/field-notes', href: 'field-notes/', key: 'nav.notes' },
    { path: '/explore', href: 'explore/', key: 'nav.explore' }
  ];

  const explorePaths = ['/explore', '/souk', '/history', '/culture', '/agriculture', '/nearby'];
  const routeLinks = routes.map(({ path: routePath, href, key }) => {
    const current = routePath === '/explore' ? explorePaths.some((route) => path.endsWith(route)) : path.endsWith(routePath);
    return `<a href="${root}${href}" data-i18n="${key}"${current ? ' class="is-current" aria-current="page"' : ''}>${{
      'nav.visit': 'Before you go',
      'nav.planner': 'Plan your visit',
      'nav.finds': 'What to look for',
      'nav.map': 'Market map',
      'nav.notes': 'Local tips',
      'nav.explore': 'Explore Agadir'
    }[key]}</a>`;
  }).join('');

  const header = `
    <a class="skip-link" href="#main" data-i18n="a11y.skip">Skip to content</a>
    <header class="site-header">
      <div class="header-inner page-width">
        <a class="brand" href="${root}index.html" aria-label="Souk El Had visitor guide home" data-i18n-aria="brand.aria">
          <span class="brand-mark" aria-hidden="true"><span></span></span>
          <span class="brand-name">SOUK EL HAD <small data-i18n="brand.tagline">AGADIR · MOROCCO</small></span>
        </a>
        <button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="primary-nav" data-i18n-aria="nav.open"><span></span><span></span></button>
        <nav class="primary-nav" id="primary-nav" aria-label="Main navigation" data-i18n-aria="nav.mainAria">${routeLinks}</nav>
        <div class="header-actions">
          <label class="sr-only" for="language-select" data-i18n="nav.language">Choose language</label>
          <select class="language-select" id="language-select" aria-label="Choose language" data-i18n-aria="nav.language">
            <option value="en">EN</option><option value="fr">FR</option><option value="ar">عربي</option><option value="es">ES</option><option value="de">DE</option><option value="it">IT</option>
          </select>
          <a class="button button--small button--ink header-cta" href="${root}planner/" data-i18n="nav.cta">Plan your visit <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </header>`;

  const footer = `
    <footer class="site-footer">
      <div class="footer-main page-width">
        <a class="brand brand--footer" href="${root}index.html">
          <span class="brand-mark" aria-hidden="true"><span></span></span>
          <span class="brand-name">SOUK EL HAD <small data-i18n="brand.tagline">AGADIR · MOROCCO</small></span>
        </a>
        <p class="footer-note" data-i18n="footer.note">An independent visitor guide. Practical details are a starting point; local opening patterns and access can change.</p>
        <div class="footer-links">
          <nav aria-label="Guide pages" data-i18n-aria="nav.mainAria">
            <a href="${root}visit/" data-i18n="nav.visit">Before you go</a>
            <a href="${root}planner/" data-i18n="nav.planner">Plan your visit</a>
            <a href="${root}market/" data-i18n="nav.finds">What to look for</a>
            <a href="${root}map/" data-i18n="nav.map">Market map</a>
            <a href="${root}faq/" data-i18n="faq.title">Frequently asked questions</a>
            <a href="${root}explore/" data-i18n="nav.explore">Explore Agadir</a>
          </nav>
          <nav class="footer-legal" aria-label="Privacy and site terms" data-i18n-aria="footer.legalAria">
            <a href="${root}privacy/" data-i18n="footer.privacy">Privacy</a>
            <a href="${root}terms/" data-i18n="footer.terms">Terms</a>
            <button type="button" id="open-cookie-settings" data-i18n="footer.cookies">Cookie choices</button>
          </nav>
          <a class="footer-source" href="https://visitagadir.com/en/destinations/souk-el-had-the-big-market/" target="_blank" rel="noopener noreferrer"><span data-i18n="footer.source">Market facts from Visit Agadir</span><span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div class="footer-bottom page-width"><span>© <span id="year">2026</span> Souk El Had Visitor Guide</span><a href="#main" data-i18n="footer.top">Back to the top ↑</a><span data-i18n="footer.hoursNote">Hours shown are approximate; confirm locally.</span></div>
    </footer>
    <div class="toast" id="toast" role="status" aria-live="polite"></div>
    <aside class="cookie-notice fixed inset-x-4 bottom-4 z-[80] mx-auto w-[calc(100%-2rem)] max-w-2xl rounded-lg border p-5 shadow-2xl sm:p-7" id="cookie-notice" role="region" aria-labelledby="cookie-title" aria-describedby="cookie-message" hidden>
      <div class="cookie-notice__copy">
        <p class="cookie-notice__eyebrow" data-i18n="cookies.eyebrow">YOUR PRIVACY</p>
        <h2 id="cookie-title" data-i18n="cookies.title">A quick note about privacy</h2>
        <p id="cookie-message" data-i18n="cookies.message">Your language and saved visit notes stay on this device. One necessary cookie remembers your choice. We do not use advertising or analytics cookies.</p>
      </div>
      <div class="cookie-notice__actions">
        <button class="button button--ink button--compact" type="button" data-cookie-choice="essential" data-i18n="cookies.essential">Continue with necessary cookies only</button>
        <a class="cookie-notice__link" href="${root}privacy/#cookies" data-i18n="cookies.learn">Read our privacy details</a>
      </div>
    </aside>`;

  const headerMount = document.querySelector('[data-site-header]');
  if (headerMount) {
    headerMount.insertAdjacentHTML('afterend', header);
    headerMount.remove();
  }
  const footerMount = document.querySelector('[data-site-footer]');
  if (footerMount) {
    footerMount.insertAdjacentHTML('beforebegin', footer);
    footerMount.remove();
  }
})();
