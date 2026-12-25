<script setup>
/**
 * Contact page — form posts to /api/contact (honeypot + rate limit +
 * reCAPTCHA v3 when configured server-side). Messages are stored in the
 * database and emailed to the site owner once SMTP_* is configured; until
 * then the API confirms storage and skips sending.
 */
import { ref, computed } from 'vue';
import { useI18n } from '../composables/useI18n.js';
import { useSeo, breadcrumbJsonld, crumbs } from '../composables/useSeo.js';
import { executeRecaptcha } from '../lib/recaptcha.js';

const { t, lang } = useI18n();

const path = `/${lang.value}/contact`;
useSeo({
  title: `${t('contact.title')} · Souk El Had`,
  description: t('contact.lede'),
  path,
  jsonld: [
    {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: t('contact.title'),
      description: t('contact.lede'),
      inLanguage: lang.value,
      url: `${path}`,
    },
    breadcrumbJsonld(crumbs(lang.value, t, [{ name: t('contact.title'), path }])),
  ],
});

const name = ref('');
const email = ref('');
const subject = ref('');
const message = ref('');
const website = ref(''); // honeypot — must stay empty
const state = ref('idle'); // idle | sending | done | error
const errorKind = ref(''); // '' | 'bad_email' | 'bad_message' | 'captcha' | 'rate_limited' | 'network'

const canSend = computed(() => email.value.includes('@') && message.value.trim().length >= 10);

async function submit() {
  if (state.value === 'sending' || !canSend.value) return;
  state.value = 'sending';
  errorKind.value = '';
  try {
    const captcha = await executeRecaptcha('contact');
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: name.value,
        email: email.value,
        subject: subject.value,
        message: message.value,
        lang: lang.value,
        website: website.value,
        captcha,
      }),
    });
    const json = await res.json().catch(() => ({}));
    if (res.ok && json.ok) {
      state.value = 'done';
      name.value = subject.value = message.value = '';
      // GA4 lead event (importable as a Google Ads conversion).
      // gtag exists once GA4 is enabled in the admin panel; silently skip
      // otherwise — the beacon in App.vue still records the visit.
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'generate_lead', { method: 'contact_form', transport_type: 'beacon' });
      }
    } else {
      errorKind.value = json.error || 'network';
      state.value = 'error';
    }
  } catch {
    errorKind.value = 'network';
    state.value = 'error';
  }
}

const errorText = computed(() => {
  if (errorKind.value === 'captcha') return t('contact.errorCaptcha');
  if (errorKind.value === 'rate_limited') return t('contact.errorRate');
  return t('contact.errorTitle');
});
</script>

<template>
  <div>
    <header class="page-head">
      <div class="container">
        <p class="kicker">{{ t('footer.contact') }}</p>
        <h1>{{ t('contact.title') }}</h1>
        <p class="lede">{{ t('contact.lede') }}</p>
      </div>
    </header>

    <section class="section">
      <div class="container contact-grid">
        <div class="contact-card">
          <form v-if="state !== 'done'" class="contact-form" @submit.prevent="submit">
            <label class="hp-field" aria-hidden="true" tabindex="-1">
              {{ t('admin.hpField') }}
              <input v-model="website" type="text" name="website" tabindex="-1" autocomplete="off" />
            </label>

            <div class="field-row">
              <label>
                <span>{{ t('contact.name') }}</span>
                <input v-model="name" type="text" name="name" :placeholder="t('contact.namePh')" maxlength="120" autocomplete="name" />
              </label>
              <label>
                <span>{{ t('contact.email') }} *</span>
                <input v-model="email" type="email" name="email" required :placeholder="t('contact.emailPh')" maxlength="255" autocomplete="email" />
              </label>
            </div>

            <label>
              <span>{{ t('contact.subject') }}</span>
              <input v-model="subject" type="text" name="subject" :placeholder="t('contact.subjectPh')" maxlength="200" />
            </label>

            <label>
              <span>{{ t('contact.message') }} *</span>
              <textarea v-model="message" name="message" rows="7" required minlength="10" maxlength="4000" :placeholder="t('contact.messagePh')"></textarea>
            </label>

            <button class="btn btn-accent" type="submit" :disabled="state === 'sending' || !canSend">
              {{ state === 'sending' ? t('contact.sending') : t('contact.send') }}
            </button>

            <p v-if="state === 'error'" class="contact-error" role="alert">{{ errorText }}</p>
            <p class="contact-privacy">
              {{ t('contact.captchaNote') }}
              <RouterLink :to="`/${lang}/privacy`">{{ t('contact.privacyLead') }} {{ t('footer.privacy') }}</RouterLink>
            </p>
          </form>

          <div v-else class="contact-done">
            <p class="contact-done-mark" aria-hidden="true">✓</p>
            <h2>{{ t('contact.successTitle') }}</h2>
            <p>{{ t('contact.successNote') }}</p>
            <button class="btn btn-secondary" type="button" @click="state = 'idle'">{{ t('contact.title') }}</button>
          </div>
        </div>

        <aside class="contact-aside">
          <p class="contact-aside-title">{{ t('contact.replyNote') }}</p>
          <p class="contact-aside-hours">{{ t('footer.hoursNote') }}</p>
          <p class="contact-aside-note">
            {{ t('contact.privacyLead') }}
            <RouterLink :to="`/${lang}/privacy`">{{ t('footer.privacy') }}</RouterLink>
          </p>
        </aside>
      </div>
    </section>
  </div>
</template>

<style scoped>
.contact-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.7fr) minmax(240px, 1fr);
  gap: 2.5rem;
  align-items: start;
}
.contact-card {
  background: var(--paper-light);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  padding: clamp(1.25rem, 3vw, 2.25rem);
  box-shadow: var(--shadow-soft);
}
.contact-form { display: grid; gap: 1.1rem; }
.contact-form label { display: grid; gap: 0.4rem; }
.contact-form label span { font-size: 0.9rem; font-weight: 600; color: var(--ink-soft); }
.contact-form input,
.contact-form textarea {
  font: inherit;
  color: var(--ink);
  background: var(--paper);
  border: 1px solid var(--line-strong);
  border-radius: var(--radius);
  padding: 0.7rem 0.9rem;
  width: 100%;
}
.contact-form input:focus-visible,
.contact-form textarea:focus-visible {
  outline: 2px solid var(--terracotta);
  outline-offset: 1px;
  border-color: var(--terracotta);
}
.field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.1rem; }
.contact-form .btn { justify-self: start; margin-top: 0.25rem; }
.contact-error { color: var(--terracotta-deep); font-weight: 600; margin: 0; }
.contact-privacy { font-size: 0.8rem; color: var(--ink-soft); margin: 0; }
.contact-privacy a { color: inherit; }
.hp-field {
  position: absolute !important;
  left: -9999px !important;
  width: 1px;
  height: 1px;
  overflow: hidden;
}
.contact-done { text-align: center; padding: 2rem 1rem; }
.contact-done-mark {
  font-size: 2.5rem;
  color: var(--moss);
  margin: 0 0 0.5rem;
  font-weight: 700;
}
.contact-done h2 { margin: 0 0 0.5rem; font-family: var(--serif); }
.contact-done .btn { margin-top: 1.25rem; }
.contact-aside {
  background: var(--paper-deep);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
  display: grid;
  gap: 1rem;
}
.contact-aside-title { margin: 0; font-weight: 600; }
.contact-aside-hours, .contact-aside-note { margin: 0; color: var(--ink-soft); font-size: 0.92rem; }
@media (max-width: 860px) {
  .contact-grid { grid-template-columns: 1fr; }
  .field-row { grid-template-columns: 1fr; }
}
</style>
