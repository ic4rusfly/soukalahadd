<script setup>
/**
 * Admin → Mails: two sub-tabs.
 *  - Inbox: contact-form messages (stored in the DB; every submission is
 *    also emailed with a CC to the owner inbox via SMTP).
 *  - Compose: send an email through the SMTP configured in the environment.
 * Reply pre-fills Compose with the visitor's address.
 */
import { ref, computed, onMounted } from 'vue';
import { useI18n } from '../../composables/useI18n.js';
import { adminApi } from '../../lib/adminApi.js';

const { t } = useI18n();
const emit = defineEmits(['toast']);

const tab = ref('inbox');
const messages = ref([]);
const busy = ref(true);
const error = ref('');
const mail = ref({ smtp: false, from: null });

const to = ref('');
const subject = ref('');
const body = ref('');
const sending = ref(false);
const sendState = ref(''); // '' | 'ok' | 'error'
const sendResponse = ref('');
const sendError = ref('');

async function load() {
  busy.value = true;
  error.value = '';
  try {
    const [a, b] = await Promise.all([adminApi.messages(), adminApi.mailStatus()]);
    messages.value = a.messages || [];
    mail.value = { smtp: Boolean(b.smtp), from: b.from || null };
  } catch {
    error.value = t('admin.loadError');
  } finally {
    busy.value = false;
  }
}
onMounted(load);

const unread = computed(() => messages.value.filter((m) => m.status === 'new').length);

async function remove(m) {
  if (!confirm(t('admin.confirmDelete'))) return;
  try {
    await adminApi.deleteMessage(m.id);
    await load();
    emit('toast', t('admin.saved'));
  } catch {
    emit('toast', t('admin.saveError'));
  }
}

function reply(m) {
  tab.value = 'compose';
  to.value = m.email || '';
  if (!subject.value) subject.value = `Re: ${m.subject || ''}`.trim();
  sendState.value = '';
}

async function send() {
  if (sending.value) return;
  sending.value = true;
  sendState.value = '';
  try {
    const res = await adminApi.sendMail({ to: to.value, subject: subject.value, message: body.value });
    sendResponse.value = res.response || '';
    sendState.value = 'ok';
    to.value = subject.value = body.value = '';
  } catch (e) {
    sendState.value = 'error';
    sendError.value = e.code || 'request_failed';
  } finally {
    sending.value = false;
  }
}
</script>

<template>
  <div class="admin-view">
    <header class="admin-view-head">
      <h2>{{ t('admin.mailsTitle') }}</h2>
      <span class="badge" :class="{ 'badge-pub': mail.smtp }">
        {{ mail.smtp ? `${t('admin.mailReady')} · ${mail.from}` : t('admin.mailNotConfigured') }}
      </span>
    </header>

    <div class="mails-tabs">
      <button class="chip" :class="{ active: tab === 'inbox' }" @click="tab = 'inbox'">
        {{ t('admin.mailsInbox') }} <b v-if="unread">· {{ unread }}</b>
      </button>
      <button class="chip" :class="{ active: tab === 'compose' }" @click="tab = 'compose'">
        {{ t('admin.mailsComposeTab') }}
      </button>
    </div>

    <p v-if="busy" class="admin-loading">{{ t('admin.loading') }}</p>
    <p v-else-if="error" class="admin-error">{{ error }}</p>

    <!-- ---------- inbox ---------- -->
    <div v-else-if="tab === 'inbox'" class="mails-inbox">
      <p v-if="!messages.length" class="empty-state">{{ t('admin.mailsInboxEmpty') }}</p>
      <article v-for="m in messages" :key="m.id" class="mail-row" :class="{ 'is-new': m.status === 'new' }">
        <header class="mail-row-head">
          <strong>{{ m.subject || t('admin.subject') }}</strong>
          <span class="mail-row-meta">
            {{ m.email }} · {{ String(m.created_at || '').slice(0, 16).replace('T', ' ') }} · {{ m.lang || '—' }}
          </span>
        </header>
        <p class="mail-row-body">{{ m.message }}</p>
        <footer class="mail-row-actions">
          <button class="btn btn-small btn-secondary" @click="reply(m)">{{ t('admin.mailsReply') }}</button>
          <button class="btn btn-small btn-danger" @click="remove(m)">{{ t('admin.delete') }}</button>
        </footer>
      </article>
    </div>

    <!-- ---------- compose ---------- -->
    <div v-else class="mails-compose">
      <p class="admin-note">{{ t('admin.mailsCcNote') }}</p>
      <label>
        <span>{{ t('admin.mailsTo') }}</span>
        <input v-model="to" type="email" autocomplete="off" />
      </label>
      <label>
        <span>{{ t('admin.subject') }}</span>
        <input v-model="subject" type="text" maxlength="200" />
      </label>
      <label>
        <span>{{ t('admin.mailBody') }}</span>
        <textarea v-model="body" rows="10"></textarea>
      </label>
      <div class="mails-send-row">
        <button class="btn btn-accent" :disabled="sending || !to || !subject || !body" @click="send">
          {{ sending ? t('admin.loading') : t('admin.mailsComposeSend') }}
        </button>
        <span v-if="sendState === 'ok'" class="mails-ok">{{ t('admin.mailsComposeSent') }}<small v-if="sendResponse"> · {{ sendResponse }}</small></span>
        <span v-else-if="sendState === 'error'" class="admin-error">{{ t('admin.mailsComposeError') }} ({{ sendError }})</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.mails-tabs { display: flex; gap: 0.4rem; }
.mails-inbox { display: flex; flex-direction: column; gap: 0.7rem; }
.mail-row {
  background: var(--paper-light);
  border: 1px solid var(--line);
  border-left: 4px solid var(--line-strong);
  border-radius: var(--radius);
  padding: 0.8rem 1rem;
}
.mail-row.is-new { border-left-color: var(--terracotta); }
.mail-row-head { display: flex; justify-content: space-between; gap: 1rem; flex-wrap: wrap; }
.mail-row-head strong { font-size: 0.95rem; }
.mail-row-meta { font-size: 0.78rem; color: var(--ink-soft); }
.mail-row-body { margin: 0.5rem 0; white-space: pre-wrap; font-size: 0.9rem; }
.mail-row-actions { display: flex; gap: 0.5rem; }
.btn-danger { background: var(--terracotta-deep); color: var(--on-accent); }
.mails-compose { display: flex; flex-direction: column; gap: 0.9rem; max-width: 640px; }
.mails-compose label { display: grid; gap: 0.35rem; }
.mails-compose label span { font-size: 0.85rem; font-weight: 600; color: var(--ink-soft); }
.mails-compose input, .mails-compose textarea {
  font: inherit; color: var(--ink); background: var(--paper);
  border: 1px solid var(--line-strong); border-radius: var(--radius); padding: 0.6rem 0.8rem;
}
.mails-send-row { display: flex; align-items: center; gap: 1rem; }
.mails-ok { color: var(--moss); font-weight: 600; }
.admin-note { font-size: 0.8rem; color: var(--ink-soft); margin: 0; }
</style>
