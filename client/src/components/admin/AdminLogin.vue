<script setup>
/**
 * /admin — login screen. Honeypot field (hidden, must stay empty) and a
 * mount-timestamp elapsed check back up the server-side antibot; failed
 * attempts lock the account with escalating timeouts (30 s → 15 min).
 */
import { ref, onMounted } from 'vue';
import { useI18n } from '../../composables/useI18n.js';
import { adminApi } from '../../lib/adminApi.js';

const { t } = useI18n();
const emit = defineEmits(['authenticated']);

const email = ref('');
const password = ref('');
const website = ref(''); // honeypot — humans never see or fill this
const mountedAt = Date.now();
const busy = ref(false);
const error = ref('');
const lockedFor = ref(0);

let timer = null;
onMounted(() => {
  timer = setInterval(() => {
    lockedFor.value = lockedFor.value > 0 ? lockedFor.value - 1 : 0;
  }, 1000);
});

async function submit() {
  if (busy.value || lockedFor.value > 0) return;
  busy.value = true;
  error.value = '';
  try {
    const res = await adminApi.login({
      email: email.value,
      password: password.value,
      website: website.value,
      elapsed: Date.now() - mountedAt,
    });
    emit('authenticated', res.user);
  } catch (e) {
    if (e.code === 'locked') {
      lockedFor.value = e.data?.retryAfter || 30;
      error.value = t('admin.errLocked').replace('{s}', String(lockedFor.value));
    } else if (e.code === 'invalid') {
      const rem = e.data?.remaining;
      error.value = t('admin.errInvalid') + (rem ? ' ' + t('admin.errRemaining').replace('{n}', String(rem)) : '');
    } else {
      error.value = t('admin.errInvalid');
    }
  } finally {
    busy.value = false;
  }
}
</script>

<template>
  <div class="admin-login-wrap">
    <form class="admin-login" @submit.prevent="submit">
      <span class="brand-mark" aria-hidden="true">🧺</span>
      <h1>{{ t('admin.loginTitle') }}</h1>
      <p class="admin-login-sub">{{ t('admin.loginSub') }}</p>

      <label class="hp-field" tabindex="-1" autocomplete="off" aria-hidden="true">
        {{ t('admin.hpField') }}
        <input v-model="website" type="text" name="website" tabindex="-1" autocomplete="off" />
      </label>

      <label>
        {{ t('admin.email') }}
        <input v-model="email" type="email" required autocomplete="username" />
      </label>
      <label>
        {{ t('admin.password') }}
        <input v-model="password" type="password" required autocomplete="current-password" />
      </label>

      <p v-if="error" class="admin-error" role="alert">{{ error }}</p>
      <button class="btn btn-accent" type="submit" :disabled="busy || lockedFor > 0">
        {{ lockedFor > 0 ? t('admin.lockedBtn').replace('{s}', String(lockedFor)) : t('admin.signIn') }}
      </button>
      <p class="admin-note">{{ t('admin.secureNote') }}</p>
    </form>
  </div>
</template>

<style scoped>
.admin-login-wrap {
  min-height: calc(100dvh - var(--header-h, 62px));
  display: grid;
  place-items: center;
  padding: 2rem 1rem;
}
.admin-login {
  width: min(420px, 100%);
  background: var(--paper-light);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-soft);
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}
.admin-login .brand-mark {
  font-size: 2rem;
}
.admin-login h1 {
  font-family: var(--serif);
  font-size: 1.5rem;
}
.admin-login-sub {
  color: var(--ink-soft);
  font-size: 0.92rem;
  margin-top: -0.5rem;
}
.admin-login label {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--ink-soft);
}
.admin-login input {
  font: inherit;
  font-weight: 400;
  padding: 0.65em 0.9em;
  border: 1px solid var(--line-strong);
  border-radius: 12px;
  background: var(--paper);
  color: var(--ink);
}
.hp-field {
  position: absolute !important;
  left: -9999px !important;
  height: 1px;
  overflow: hidden;
}
.admin-error {
  color: var(--terracotta-deep);
  background: rgba(185, 91, 63, 0.08);
  border-radius: 10px;
  padding: 0.6rem 0.9rem;
  font-size: 0.9rem;
}
.admin-note {
  font-size: 0.78rem;
  color: var(--ink-soft);
  text-align: center;
}
</style>
