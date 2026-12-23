<script setup>
/** User management (admin role only): create editors/admins, reset passwords, delete. */
import { ref, onMounted } from 'vue';
import { useI18n } from '../../composables/useI18n.js';
import { adminApi } from '../../lib/adminApi.js';

const { t } = useI18n();
const emit = defineEmits(['toast']);

const users = ref([]);
const busy = ref(true);
const error = ref('');
const form = ref({ email: '', password: '', name: '', role: 'editor' });
const creating = ref(false);

async function load() {
  busy.value = true;
  try {
    users.value = (await adminApi.users()).users;
  } catch {
    error.value = t('admin.loadError');
  } finally {
    busy.value = false;
  }
}
onMounted(load);

async function create() {
  creating.value = true;
  error.value = '';
  try {
    await adminApi.createUser(form.value);
    form.value = { email: '', password: '', name: '', role: 'editor' };
    emit('toast', t('admin.userCreated'));
    await load();
  } catch (e) {
    error.value = e.code === 'password_too_short' ? t('admin.pwdShort') : t('admin.saveError');
  } finally {
    creating.value = false;
  }
}

async function resetPassword(u) {
  const pwd = prompt(t('admin.newPwdPrompt'));
  if (!pwd) return;
  try {
    await adminApi.patchUser(u.id, { password: pwd });
    emit('toast', t('admin.pwdChanged'));
  } catch (e) {
    error.value = e.code === 'password_too_short' ? t('admin.pwdShort') : t('admin.saveError');
  }
}

async function toggleRole(u) {
  await adminApi.patchUser(u.id, { role: u.role === 'admin' ? 'editor' : 'admin' });
  await load();
}

async function remove(u) {
  if (!confirm(t('admin.confirmDelete'))) return;
  await adminApi.deleteUser(u.id);
  await load();
}
</script>

<template>
  <div class="admin-view">
    <header class="admin-view-head"><h2>{{ t('admin.usersTitle') }}</h2></header>
    <p v-if="error" class="admin-error">{{ error }}</p>

    <div class="users-grid">
      <table class="admin-table">
        <thead>
          <tr><th>{{ t('admin.email') }}</th><th>{{ t('admin.role') }}</th><th>{{ t('admin.lastLogin') }}</th><th></th></tr>
        </thead>
        <tbody>
          <tr v-for="u in users" :key="u.id">
            <td><strong>{{ u.name }}</strong><small class="pub-slug">{{ u.email }}</small></td>
            <td><span class="badge" :class="{ 'badge-pub': u.role === 'admin' }">{{ u.role }}</span></td>
            <td>{{ (u.last_login_at || '—').slice(0, 10) }}</td>
            <td class="pub-actions">
              <button class="mini-btn" @click="resetPassword(u)">{{ t('admin.resetPwd') }}</button>
              <button class="mini-btn" @click="toggleRole(u)">{{ u.role === 'admin' ? t('admin.makeEditor') : t('admin.makeAdmin') }}</button>
              <button class="mini-btn mini-danger" @click="remove(u)">{{ t('admin.delete') }}</button>
            </td>
          </tr>
        </tbody>
      </table>

      <form class="user-form" @submit.prevent="create">
        <h3>{{ t('admin.newUser') }}</h3>
        <label>{{ t('admin.email') }}<input v-model="form.email" type="email" required /></label>
        <label>{{ t('admin.name') }}<input v-model="form.name" type="text" /></label>
        <label>{{ t('admin.password') }}<input v-model="form.password" type="password" required minlength="10" /></label>
        <label>{{ t('admin.role') }}
          <select v-model="form.role"><option value="editor">editor</option><option value="admin">admin</option></select>
        </label>
        <button class="btn btn-accent" type="submit" :disabled="creating">{{ t('admin.create') }}</button>
        <p class="admin-note">{{ t('admin.pwdHint') }}</p>
      </form>
    </div>
  </div>
</template>

<style scoped>
.admin-view { display: flex; flex-direction: column; gap: 1rem; }
.users-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(280px, 1fr); gap: 1.2rem; align-items: start; }
.user-form { background: var(--paper-light); border: 1px solid var(--line); border-radius: var(--radius-lg); padding: 1.2rem; display: flex; flex-direction: column; gap: 0.7rem; }
.user-form h3 { font-family: var(--serif); }
.user-form label { display: flex; flex-direction: column; gap: 0.3rem; font-size: 0.82rem; font-weight: 700; color: var(--ink-soft); }
.user-form input, .user-form select { font: inherit; font-weight: 400; padding: 0.6em 0.8em; border: 1px solid var(--line-strong); border-radius: 12px; background: var(--paper); }
.pub-actions { display: flex; gap: 0.35rem; flex-wrap: wrap; }
@media (max-width: 900px) { .users-grid { grid-template-columns: 1fr; } }
</style>
