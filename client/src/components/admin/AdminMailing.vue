<script setup>
/**
 * Mailing service — subscriber list + provider configuration. Sending is
 * scaffolded: when SMTP/Resend credentials are added (env or settings),
 * drafts composed here will go out to the subscriber list.
 */
import { ref, onMounted, computed } from 'vue';
import { useI18n } from '../../composables/useI18n.js';
import { adminApi } from '../../lib/adminApi.js';

const { t } = useI18n();
const emit = defineEmits(['toast']);

const subs = ref([]);
const settings = ref({});
const subject = ref('');
const body = ref('');
const busy = ref(true);
const error = ref('');

async function load() {
  busy.value = true;
  try {
    const [a, b] = await Promise.all([adminApi.subscribers(), adminApi.settings()]);
    subs.value = a.subscribers;
    settings.value = b.settings;
  } catch {
    error.value = t('admin.loadError');
  } finally {
    busy.value = false;
  }
}
onMounted(load);

const mailReady = computed(() => Boolean(settings.value.mail_configured === 'true' || settings.value.mail_configured === true));
const csv = computed(() =>
  ['email,lang,created_at', ...subs.value.map((s) => `${s.email},${s.lang || ''},${s.created_at || ''}`)].join('\n'),
);

async function saveMailSettings() {
  await adminApi.saveSettings({
    mail_provider: settings.value.mail_provider || 'smtp',
    mail_from: settings.value.mail_from || '',
    smtp_host: settings.value.smtp_host || '',
    smtp_port: settings.value.smtp_port || '',
    smtp_user: settings.value.smtp_user || '',
    mail_configured: mailReady.value ? 'true' : 'false',
  });
  emit('toast', t('admin.saved'));
}

async function remove(s) {
  if (!confirm(t('admin.confirmDelete'))) return;
  await adminApi.deleteSubscriber(s.email);
  await load();
}

function downloadCsv() {
  const blob = new Blob([csv.value], { type: 'text/csv' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'subscribers.csv';
  a.click();
  URL.revokeObjectURL(a.href);
}
</script>

<template>
  <div class="admin-view">
    <header class="admin-view-head">
      <h2>{{ t('admin.mailTitle') }}</h2>
      <span class="badge" :class="{ 'badge-pub': mailReady }">
        {{ mailReady ? t('admin.mailReady') : t('admin.mailNotConfigured') }}
      </span>
    </header>
    <p v-if="!mailReady" class="callout">{{ t('admin.mailSetupHint') }}</p>

    <div class="mail-grid">
      <div class="mail-card">
        <h3>{{ t('admin.subscribers') }} ({{ subs.length }})</h3>
        <p v-if="busy" class="admin-loading">{{ t('admin.loading') }}</p>
        <table v-else class="admin-table">
          <tbody>
            <tr v-for="s in subs" :key="s.email">
              <td>{{ s.email }}</td>
              <td><span class="badge">{{ s.lang || '—' }}</span></td>
              <td class="pub-actions"><button class="mini-btn mini-danger" @click="remove(s)">{{ t('admin.delete') }}</button></td>
            </tr>
            <tr v-if="!busy && !subs.length"><td class="empty-state">{{ t('admin.noSubs') }}</td></tr>
          </tbody>
        </table>
        <button class="btn btn-secondary" style="margin-top: 0.8rem" :disabled="!subs.length" @click="downloadCsv">
          {{ t('admin.exportCsv') }}
        </button>
      </div>

      <div class="mail-card">
        <h3>{{ t('admin.compose') }}</h3>
        <label>{{ t('admin.subject') }}<input v-model="subject" type="text" /></label>
        <label>{{ t('admin.mailBody') }}<textarea v-model="body" rows="8"></textarea></label>
        <button class="btn btn-accent" disabled :title="t('admin.mailNotConfigured')">{{ t('admin.sendTest') }}</button>
        <p class="admin-note">{{ t('admin.composeNote') }}</p>

        <h3 style="margin-top: 1.4rem">{{ t('admin.mailConfig') }}</h3>
        <label>{{ t('admin.mailFrom') }}<input v-model="settings.mail_from" type="text" placeholder="newsletter@soukalahad…" /></label>
        <label>SMTP host<input v-model="settings.smtp_host" type="text" /></label>
        <label>SMTP port<input v-model="settings.smtp_port" type="text" placeholder="587" /></label>
        <label>SMTP user<input v-model="settings.smtp_user" type="text" /></label>
        <label class="check"><input v-model="mailReady" type="checkbox" /> {{ t('admin.mailEnabled') }}</label>
        <button class="btn btn-secondary" @click="saveMailSettings">{{ t('admin.save') }}</button>
        <p class="admin-note">{{ t('admin.smtpSecretNote') }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.admin-view { display: flex; flex-direction: column; gap: 1rem; }
.mail-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 1rem; align-items: start; }
.mail-card { background: var(--paper-light); border: 1px solid var(--line); border-radius: var(--radius-lg); padding: 1.2rem; display: flex; flex-direction: column; gap: 0.7rem; }
.mail-card h3 { font-family: var(--serif); }
.mail-card label { display: flex; flex-direction: column; gap: 0.3rem; font-size: 0.82rem; font-weight: 700; color: var(--ink-soft); }
.mail-card input, .mail-card textarea { font: inherit; font-weight: 400; padding: 0.6em 0.8em; border: 1px solid var(--line-strong); border-radius: 12px; background: var(--paper); }
label.check { flex-direction: row; align-items: center; gap: 0.5rem; font-weight: 400; }
</style>
