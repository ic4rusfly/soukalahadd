<script setup>
/**
 * /admin — the admin panel. Not prerendered, noindex, secured by the
 * /api/admin session auth (scrypt + lockout + CSRF + honeypot).
 * Shared design system: ../styles/admin.css (imported below).
 */
import { ref, onMounted, onUnmounted } from 'vue';
import { useI18n } from '../composables/useI18n.js';
import { useSeo } from '../composables/useSeo.js';
import { adminApi } from '../lib/adminApi.js';
import BrandLogo from '../components/BrandLogo.vue';
import AdminLogin from '../components/admin/AdminLogin.vue';
import AdminDashboard from '../components/admin/AdminDashboard.vue';
import AdminPublications from '../components/admin/AdminPublications.vue';
import AdminUsers from '../components/admin/AdminUsers.vue';
import AdminMailing from '../components/admin/AdminMailing.vue';
import AdminMails from '../components/admin/AdminMails.vue';
import AdminSettings from '../components/admin/AdminSettings.vue';
import '../styles/admin.css';

const { t, lang, setLang } = useI18n();
useSeo({ title: t('admin.title'), description: 'Admin', path: '/admin', noindex: true });

const user = ref(null);
const checking = ref(true);
const view = ref('stats');
const toast = ref('');

/* the admin panel speaks 3 languages only — AR / FR / EN (site stays ×15) */
const ADMIN_LANGS = [
  { code: 'ar', label: 'عربية' },
  { code: 'fr', label: 'FR' },
  { code: 'en', label: 'EN' },
];
const ADMIN_LANG_CODES = ADMIN_LANGS.map((l) => l.code);

onMounted(async () => {
  const saved = localStorage.getItem('admin_lang');
  const wanted = ADMIN_LANG_CODES.includes(saved) ? saved : 'en';
  if (lang.value !== wanted) setLang(wanted);
  try {
    const res = await adminApi.me();
    user.value = res.user;
  } catch {
    user.value = null;
  } finally {
    checking.value = false;
  }
});
onUnmounted(() => setLang(null));

function pickAdminLang(code) {
  localStorage.setItem('admin_lang', code);
  setLang(code);
}

function showToast(msg) {
  toast.value = msg;
  setTimeout(() => (toast.value = ''), 2600);
}

async function logout() {
  await adminApi.logout();
  user.value = null;
  view.value = 'stats';
}

const navItems = [
  { id: 'stats', labelKey: 'admin.navStats', icon: '📊', adminOnly: false },
  { id: 'publications', labelKey: 'admin.navPublications', icon: '🗂️', adminOnly: false },
  { id: 'mails', labelKey: 'admin.navMails', icon: '✉️', adminOnly: false },
  { id: 'users', labelKey: 'admin.navUsers', icon: '👥', adminOnly: true },
  { id: 'mailing', labelKey: 'admin.navMailing', icon: '📣', adminOnly: false },
  { id: 'settings', labelKey: 'admin.navSettings', icon: '⚙️', adminOnly: true },
];
</script>

<template>
  <div class="admin-page">
    <AdminLogin v-if="!checking && !user" @authenticated="user = $event" />

    <div v-else-if="checking" class="admin-loading admin-center">{{ t('admin.loading') }}</div>

    <div v-else class="admin-shell">
      <aside class="admin-side">
        <div class="admin-side-brand">
          <BrandLogo :size="36" />
          <span>
            Souk El Had
            <small>{{ t('admin.title') }}</small>
          </span>
        </div>

        <nav class="admin-side-nav" :aria-label="t('admin.title')">
          <button
            v-for="item in navItems.filter((n) => !n.adminOnly || user.role === 'admin')"
            :key="item.id"
            class="admin-nav-btn"
            :class="{ active: view === item.id }"
            @click="view = item.id"
          >
            <span class="ico" aria-hidden="true">{{ item.icon }}</span>
            {{ t(item.labelKey) }}
          </button>
        </nav>

        <div class="admin-lang" role="group" :aria-label="t('nav.language')">
          <button
            v-for="l in ADMIN_LANGS"
            :key="l.code"
            class="admin-lang-btn"
            :class="{ active: lang === l.code }"
            @click="pickAdminLang(l.code)"
          >
            {{ l.label }}
          </button>
        </div>

        <div class="admin-side-user">
          <div class="who">
            {{ user.name }}
            <small>{{ user.role }}</small>
          </div>
          <button class="btn btn-small btn-secondary" @click="logout">{{ t('admin.logout') }}</button>
        </div>
      </aside>

      <main class="admin-main">
        <AdminDashboard v-if="view === 'stats'" />
        <AdminPublications v-else-if="view === 'publications'" />
        <AdminMails v-else-if="view === 'mails'" @toast="showToast" />
        <AdminUsers v-else-if="view === 'users'" @toast="showToast" />
        <AdminMailing v-else-if="view === 'mailing'" @toast="showToast" />
        <AdminSettings v-else-if="view === 'settings'" @toast="showToast" />
      </main>
    </div>

    <div v-if="toast" class="toast" role="status">{{ toast }}</div>
  </div>
</template>
