<script setup>
/** Site settings controlled from the panel: GA4 measurement id (live, no redeploy). */
import { ref, onMounted } from 'vue';
import { useI18n } from '../../composables/useI18n.js';
import { adminApi } from '../../lib/adminApi.js';

const { t } = useI18n();
const emit = defineEmits(['toast']);

const settings = ref({});
const busy = ref(true);

onMounted(async () => {
  try {
    settings.value = (await adminApi.settings()).settings;
  } finally {
    busy.value = false;
  }
});

async function save() {
  await adminApi.saveSettings({ ga4_id: (settings.value.ga4_id || '').trim() });
  emit('toast', t('admin.saved'));
}
</script>

<template>
  <div class="admin-view">
    <header class="admin-view-head"><h2>{{ t('admin.settingsTitle') }}</h2></header>
    <div class="settings-card" v-if="!busy">
      <label>
        {{ t('admin.ga4Label') }}
        <input v-model="settings.ga4_id" type="text" placeholder="G-XXXXXXXXXX" />
      </label>
      <p class="admin-note">{{ t('admin.ga4Hint') }}</p>
      <button class="btn btn-accent" @click="save">{{ t('admin.save') }}</button>
    </div>
  </div>
</template>

<style scoped>
.admin-view { display: flex; flex-direction: column; gap: 1rem; max-width: 560px; }
.settings-card { background: var(--paper-light); border: 1px solid var(--line); border-radius: var(--radius-lg); padding: 1.2rem; display: flex; flex-direction: column; gap: 0.7rem; }
.settings-card label { display: flex; flex-direction: column; gap: 0.3rem; font-size: 0.82rem; font-weight: 700; color: var(--ink-soft); }
.settings-card input { font: inherit; font-weight: 400; padding: 0.6em 0.8em; border: 1px solid var(--line-strong); border-radius: 12px; background: var(--paper); }
</style>
