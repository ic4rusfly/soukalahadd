<script setup>
/**
 * /admin — the admin panel. Not prerendered, noindex, secured by the
 * /api/admin session auth (scrypt + lockout + CSRF + honeypot).
 */
import { ref, onMounted } from 'vue';
import { useI18n } from '../composables/useI18n.js';
import { useSeo } from '../composables/useSeo.js';
import { adminApi } from '../lib/adminApi.js';
import AdminLogin from '../components/admin/AdminLogin.vue';
import AdminDashboard from '../components/admin/AdminDashboard.vue';
import AdminPublications from '../components/admin/AdminPublications.vue';
import AdminUsers from '../components/admin/AdminUsers.vue';
import AdminMailing from '../components/admin/AdminMailing.vue';
import AdminMails from '../components/admin/AdminMails.vue';
import AdminSettings from '../components/admin/AdminSettings.vue';

const { t } = useI18n();
useSeo({ title: t('admin.title'), description: 'Admin', path: '/admin', noindex: true });

const user = ref(null);
const checking = ref(true);
const view = ref('stats');
const toast = ref('');

onMounted(async () => {
  try {
    const res = await adminApi.me();
    user.value = res.user;
  } catch {
    user.value = null;
  } finally {
    checking.value = false;
  }
});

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
  { id: 'stats', labelKey: 'admin.navStats', adminOnly: false },
  { id: 'publications', labelKey: 'admin.navPublications', adminOnly: false },
  { id: 'mails', labelKey: 'admin.navMails', adminOnly: false },
  { id: 'users', labelKey: 'admin.navUsers', adminOnly: true },
  { id: 'mailing', labelKey: 'admin.navMailing', adminOnly: false },
  { id: 'settings', labelKey: 'admin.navSettings', adminOnly: true },
];
</script>

<template>
  <div class="admin-page">
    <AdminLogin v-if="!checking && !user" @authenticated="user = $event" />

    <div v-else-if="checking" class="admin-loading admin-center">{{ t('admin.loading') }}</div>

    <div v-else class="admin-shell">
      <header class="admin-topbar">
        <div>
          <strong>{{ t('admin.title') }}</strong>
          <small> · {{ user.name }} ({{ user.role }})</small>
        </div>
        <button class="btn btn-secondary btn-small" @click="logout">{{ t('admin.logout') }}</button>
      </header>

      <div class="admin-body">
        <nav class="admin-nav" :aria-label="t('admin.title')">
          <button
            v-for="item in navItems.filter((n) => !n.adminOnly || user.role === 'admin')"
            :key="item.id"
            class="admin-nav-btn"
            :class="{ active: view === item.id }"
            @click="view = item.id"
          >
            {{ t(item.labelKey) }}
          </button>
        </nav>

        <main class="admin-main">
          <AdminDashboard v-if="view === 'stats'" />
          <AdminPublications v-else-if="view === 'publications'" />
          <AdminMails v-else-if="view === 'mails'" @toast="showToast" />
          <AdminUsers v-else-if="view === 'users'" @toast="showToast" />
          <AdminMailing v-else-if="view === 'mailing'" @toast="showToast" />
          <AdminSettings v-else-if="view === 'settings'" @toast="showToast" />
        </main>
      </div>
    </div>

    <div v-if="toast" class="toast" role="status">{{ toast }}</div>
  </div>
</template>

<style scoped>
.admin-page { min-height: calc(100dvh - var(--header-h, 62px)); background: var(--paper); }
.admin-center { padding: 4rem 1rem; text-align: center; color: var(--ink-soft); }
.admin-topbar {
  display: flex; justify-content: space-between; align-items: center;
  padding: 0.8rem 1.4rem;
  background: var(--moss-deep); color: var(--paper-light);
}
.admin-topbar small { opacity: 0.8; }
.admin-body { display: grid; grid-template-columns: 220px minmax(0, 1fr); gap: 1.2rem; padding: 1.4rem; max-width: 1240px; margin: 0 auto; }
.admin-nav { display: flex; flex-direction: column; gap: 0.4rem; position: sticky; top: calc(var(--header-h, 62px) + 1rem); align-self: start; }
.admin-nav-btn {
  font: inherit; text-align: start; padding: 0.6rem 0.9rem;
  border: 1px solid var(--line); border-radius: 12px; background: var(--paper-light);
  cursor: pointer; color: var(--ink);
}
.admin-nav-btn:hover { background: var(--paper-deep); }
.admin-nav-btn.active { background: var(--moss); border-color: var(--moss); color: var(--paper-light); }
.admin-main { min-width: 0; }
@media (max-width: 800px) {
  .admin-body { grid-template-columns: 1fr; }
  .admin-nav { flex-direction: row; flex-wrap: wrap; position: static; }
}
</style>
