/**
 * reCAPTCHA v3 server-side verification.
 *
 * Configured when RECAPTCHA_SECRET_KEY is set. Until then verification is
 * skipped (returns true) so the site works before tokens are added.
 *
 * v3 flow: the client loads https://www.google.com/recaptcha/api.js?render=
 * RECAPTCHA_SITE_KEY, calls grecaptcha.execute(siteKey, { action }) and sends
 * the token with the request; the server exchanges it here. Score threshold
 * is tunable with RECAPTCHA_MIN_SCORE (default 0.5).
 */
const VERIFY_URL = 'https://www.google.com/recaptcha/api/siteverify';

export const CAPTCHA_ACTIONS = { contact: 'contact', subscribe: 'subscribe' };

export function captchaConfigured() {
  return Boolean(process.env.RECAPTCHA_SECRET_KEY);
}

/**
 * @param {string|undefined} token  token from the client (grecaptcha.execute)
 * @param {string} expectedAction   'contact' | 'subscribe'
 * @param {string} ip               remote ip (passed through to Google)
 * @returns {Promise<boolean>}      true = accept
 */
export async function verifyCaptcha(token, expectedAction, ip = '') {
  if (!captchaConfigured()) return true; // not configured → skip, never block
  if (!token || typeof token !== 'string' || token.length > 4096) return false;
  const body = new URLSearchParams({
    secret: process.env.RECAPTCHA_SECRET_KEY,
    response: token,
  });
  if (ip) body.set('remoteip', ip);
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 5000);
    const res = await fetch(VERIFY_URL, { method: 'POST', body, signal: ctrl.signal });
    clearTimeout(timer);
    if (!res.ok) return false;
    const data = await res.json();
    if (!data.success) return false;
    if (Array.isArray(data['error-codes']) && data['error-codes'].includes('invalid-input-secret')) {
      console.error('[captcha] invalid RECAPTCHA_SECRET_KEY');
      return false;
    }
    if (data.action && data.action !== expectedAction) return false;
    const min = Number(process.env.RECAPTCHA_MIN_SCORE || 0.5);
    if (typeof data.score === 'number' && data.score < min) return false;
    return true;
  } catch {
    // Verification endpoint unreachable — fail closed only when a token was
    // supplied (soft mode keeps the form usable during network hiccups).
    return false;
  }
}
