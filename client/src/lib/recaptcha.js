/**
 * reCAPTCHA v3 client helper.
 *
 * Reads the site key from /api/public-config once, lazily loads the Google
 * script on first use and returns an execution token. When no site key is
 * configured the server skips verification anyway — the helpers then resolve
 * to null and every request behaves exactly as before.
 */
let keyPromise = null;
let scriptPromise = null;

function loadSiteKey() {
  if (!keyPromise) {
    keyPromise = fetch('/api/public-config')
      .then((r) => r.json())
      .then((cfg) => (cfg?.recaptchaSiteKey || null))
      .catch(() => null);
  }
  return keyPromise;
}

function loadScript(siteKey) {
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(siteKey)}`;
      s.async = true;
      s.onload = resolve;
      s.onerror = () => { scriptPromise = null; reject(new Error('recaptcha_script_failed')); };
      document.head.appendChild(s);
    });
  }
  return scriptPromise;
}

/**
 * Execute reCAPTCHA v3 for an action ('contact' | 'subscribe').
 * Returns a token, or null when reCAPTCHA is not configured / unavailable.
 */
export async function executeRecaptcha(action) {
  try {
    if (typeof window === 'undefined' || typeof document === 'undefined') return null;
    const siteKey = await loadSiteKey();
    if (!siteKey) return null;
    await loadScript(siteKey);
    if (!window.grecaptcha?.ready) return null;
    await new Promise((resolve) => window.grecaptcha.ready(resolve));
    return (await window.grecaptcha.execute(siteKey, { action })) || null;
  } catch {
    return null;
  }
}
