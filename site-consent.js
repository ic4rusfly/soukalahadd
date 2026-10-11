(() => {
  'use strict';

  const root = document.body.dataset.root || './';
  const notice = document.getElementById('cookie-notice');
  if (!notice) return;

  const choiceKey = 'souk-privacy-choice';
  const cookieName = 'souk_privacy_choice';
  const maxAge = 60 * 60 * 24 * 365;

  function storedChoice() {
    try {
      const saved = localStorage.getItem(choiceKey);
      if (saved === 'essential') return saved;
    } catch (_) { /* A cookie may still remember the choice. */ }
    return document.cookie.split('; ').some((part) => part.startsWith(`${cookieName}=essential`));
  }

  function setFallbackCookie() {
    const secure = location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${cookieName}=essential; Max-Age=${maxAge}; Path=/; SameSite=Lax${secure}`;
  }

  async function rememberChoice() {
    try { localStorage.setItem(choiceKey, 'essential'); } catch (_) { /* Cookie fallback below. */ }
    try {
      const response = await fetch(`${root}api/cookie-consent.php`, {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ choice: 'essential' })
      });
      if (!response.ok) throw new Error(`Consent service returned ${response.status}`);
      const result = await response.json();
      if (result.ok !== true || result.choice !== 'essential') throw new Error('Consent service did not save the choice.');
    } catch (_) {
      // Static hosts do not run PHP; the notice still works with a first-party cookie.
      setFallbackCookie();
    }
    notice.hidden = true;
  }

  notice.querySelector('[data-cookie-choice="essential"]')?.addEventListener('click', rememberChoice);
  document.getElementById('open-cookie-settings')?.addEventListener('click', () => {
    notice.hidden = false;
    notice.querySelector('[data-cookie-choice="essential"]')?.focus();
  });

  if (!storedChoice()) {
    window.setTimeout(() => { notice.hidden = false; }, 550);
  }
})();
