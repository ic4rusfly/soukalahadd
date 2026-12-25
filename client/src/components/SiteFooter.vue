<script setup>
import { ref } from 'vue';
import { useI18n } from '../composables/useI18n.js';
import { executeRecaptcha } from '../lib/recaptcha.js';
import BrandLogo from './BrandLogo.vue';

const { t, lang } = useI18n();
const VISIT_AGADIR =
  'https://visitagadir.com/en/destinations/souk-el-had-the-big-market/';

const year = 2026;

/* newsletter — honeypot-protected, provider configured later in /admin */
const email = ref('');
const website = ref('');
const state = ref('idle'); // idle | done | error

async function subscribe() {
  if (state.value !== 'idle' || !email.value) return;
  try {
    const captcha = await executeRecaptcha('subscribe');
    const res = await fetch('/api/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.value, lang: lang.value, website: website.value, captcha }),
    });
    state.value = res.ok ? 'done' : 'error';
    if (res.ok) {
      email.value = '';
      // GA4 event (importable as a Google Ads conversion).
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'sign_up', { method: 'newsletter', transport_type: 'beacon' });
      }
    }
  } catch {
    state.value = 'error';
  }
}
</script>

<template>
  <footer class="site-footer">
    <span class="footer-mark" aria-hidden="true"></span>

    <div class="container">
      <!-- brand story + newsletter -->
      <div class="footer-top">
        <div class="footer-brand">
          <strong class="footer-title">
            <BrandLogo :size="44" />
            <span>Souk El Had</span>
          </strong>
          <span class="footer-tag">{{ t('brand.tagline') }}</span>
          <p class="footer-note">{{ t('footer.note') }}</p>
          <p class="footer-hours">
            <span aria-hidden="true">🕐</span>
            {{ t('footer.hoursNote') }}
          </p>
          <p class="footer-source">
            {{ t('footer.source') }}
            <a :href="VISIT_AGADIR" target="_blank" rel="noopener">visitagadir.com ↗</a>
          </p>
        </div>

        <div class="footer-sub">
          <p class="footer-sub-label">{{ t('newsletter.title') }}</p>
          <p class="footer-note">{{ t('newsletter.intro') }}</p>
          <form class="sub-form" @submit.prevent="subscribe">
            <label class="hp-field" aria-hidden="true" tabindex="-1">
              {{ t('admin.hpField') }}
              <input v-model="website" type="text" name="website" tabindex="-1" autocomplete="off" />
            </label>
            <input
              v-model="email"
              type="email"
              required
              :placeholder="t('newsletter.placeholder')"
              :aria-label="t('newsletter.placeholder')"
            />
            <button class="btn btn-small" type="submit">{{ t('newsletter.cta') }}</button>
          </form>
          <p v-if="state === 'done'" class="sub-ok" role="status">{{ t('newsletter.done') }}</p>
          <p v-else-if="state === 'error'" class="sub-err" role="alert">{{ t('newsletter.error') }}</p>
        </div>
      </div>

      <!-- grouped link columns -->
      <div class="footer-cols">
        <nav :aria-label="t('footer.colGuide')">
          <p class="footer-col-label">{{ t('footer.colGuide') }}</p>
          <div class="footer-col">
            <RouterLink :to="`/${lang}/visit`">{{ t('nav.visit') }}</RouterLink>
            <RouterLink :to="`/${lang}/pocket-guide`">{{ t('pocket.title') }}</RouterLink>
            <RouterLink :to="`/${lang}/notes`">{{ t('nav.notes') }}</RouterLink>
            <RouterLink :to="`/${lang}/faq`">{{ t('faq.title') }}</RouterLink>
          </div>
        </nav>

        <nav :aria-label="t('footer.colMarket')">
          <p class="footer-col-label">{{ t('footer.colMarket') }}</p>
          <div class="footer-col">
            <RouterLink :to="`/${lang}/map`">{{ t('nav.map') }}</RouterLink>
            <RouterLink :to="`/${lang}/news`">{{ t('news.nav') }}</RouterLink>
            <RouterLink :to="`/${lang}/gallery`">{{ t('gallery.title') }}</RouterLink>
            <RouterLink :to="`/${lang}/explore`">{{ t('nav.explore') }}</RouterLink>
          </div>
        </nav>

        <nav :aria-label="t('footer.legalAria')">
          <p class="footer-col-label">{{ t('footer.colSite') }}</p>
          <div class="footer-col">
            <RouterLink :to="`/${lang}/contact`">{{ t('footer.contact') }}</RouterLink>
            <RouterLink :to="`/${lang}/privacy`">{{ t('footer.privacy') }}</RouterLink>
            <RouterLink :to="`/${lang}/terms`">{{ t('footer.terms') }}</RouterLink>
          </div>
        </nav>
      </div>

      <!-- base line -->
      <div class="footer-base">
        <span>© {{ year }} Souk El Had guide · Agadir, Morocco</span>
        <a href="#main">{{ t('footer.top') }}</a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.sub-form {
  display: flex;
  gap: 0.4rem;
  flex-wrap: wrap;
}
.sub-form input[type='email'] {
  flex: 1 1 150px;
  font: inherit;
  font-size: 0.9rem;
  padding: 0.55em 0.85em;
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.08);
  color: inherit;
}
.sub-form input[type='email']:focus {
  outline: 2px solid var(--saffron);
  outline-offset: 1px;
}
.sub-form input::placeholder {
  color: rgba(255, 255, 255, 0.55);
}
.hp-field {
  position: absolute !important;
  left: -9999px !important;
  height: 1px;
  overflow: hidden;
}
.sub-ok,
.sub-err {
  font-size: 0.82rem;
}
.sub-ok { color: #bfe3c6; }
.sub-err { color: #f0c2b2; }
</style>
