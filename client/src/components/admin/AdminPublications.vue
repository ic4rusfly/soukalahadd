<script setup>
/**
 * Publications manager: multi-language posts (news / history / culture /
 * agriculture…) with draft → published workflow and a live preview.
 */
import { ref, onMounted, computed } from 'vue';
import { useI18n } from '../../composables/useI18n.js';
import { adminApi } from '../../lib/adminApi.js';
import { renderMarkdown } from '../../lib/tinymd.js';

const { t } = useI18n();

const pubs = ref([]);
const busy = ref(true);
const error = ref('');
const editing = ref(null); // publication being edited
const langTab = ref('en');
const LANGS = ['en', 'fr', 'ar', 'es', 'de', 'it'];
const CATEGORIES = ['news', 'history', 'culture', 'agriculture', 'guide'];

async function load() {
  busy.value = true;
  try {
    const res = await adminApi.publications();
    pubs.value = res.publications;
  } catch {
    error.value = t('admin.loadError');
  } finally {
    busy.value = false;
  }
}
onMounted(load);

function blank() {
  return {
    id: null,
    slug: '',
    category: 'news',
    status: 'draft',
    cover_image: '',
    cover_credit: '',
    title: { en: '', fr: '', ar: '' },
    excerpt: { en: '', fr: '', ar: '' },
    body_md: { en: '', fr: '', ar: '' },
  };
}

function startNew() { editing.value = blank(); langTab.value = 'en'; }
function startEdit(p) {
  editing.value = JSON.parse(JSON.stringify(p));
  for (const l of LANGS) {
    editing.value.title[l] ??= '';
    editing.value.excerpt[l] ??= '';
    editing.value.body_md[l] ??= '';
  }
  langTab.value = 'en';
}

const previewHtml = computed(() => renderMarkdown(editing.value?.body_md?.[langTab.value] || ''));

async function save() {
  const e = editing.value;
  if (!e.slug.trim() || !e.title.en.trim()) {
    error.value = t('admin.pubNeedsSlugTitle');
    return;
  }
  e.slug = e.slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '');
  try {
    await adminApi.savePublication({ ...e, cover_image: e.cover_image || null });
    editing.value = null;
    await load();
  } catch {
    error.value = t('admin.saveError');
  }
}

async function togglePublish(p) {
  await adminApi.savePublication({
    ...p,
    status: p.status === 'published' ? 'draft' : 'published',
  });
  await load();
}

async function remove(p) {
  if (!confirm(t('admin.confirmDelete'))) return;
  await adminApi.deletePublication(p.id);
  await load();
}
</script>

<template>
  <div class="admin-view">
    <header class="admin-view-head">
      <h2>{{ t('admin.pubTitle') }}</h2>
      <button class="btn btn-accent" @click="startNew">{{ t('admin.pubNew') }}</button>
    </header>
    <p v-if="error" class="admin-error">{{ error }}</p>

    <!-- list -->
    <div v-if="!editing" class="pub-list">
      <p v-if="busy" class="admin-loading">{{ t('admin.loading') }}</p>
      <table v-else class="admin-table">
        <thead>
          <tr>
            <th>{{ t('admin.pubTitleCol') }}</th>
            <th>{{ t('admin.pubCategory') }}</th>
            <th>{{ t('admin.pubStatus') }}</th>
            <th>{{ t('admin.pubUpdated') }}</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in pubs" :key="p.id">
            <td>
              <strong>{{ p.title?.en || p.slug }}</strong>
              <small class="pub-slug">/{{ p.slug }}</small>
            </td>
            <td>{{ p.category }}</td>
            <td>
              <span class="badge" :class="{ 'badge-pub': p.status === 'published' }">
                {{ p.status === 'published' ? t('admin.published') : t('admin.draft') }}
              </span>
            </td>
            <td>{{ (p.updated_at || '').slice(0, 10) }}</td>
            <td class="pub-actions">
              <button class="mini-btn" @click="startEdit(p)">{{ t('admin.edit') }}</button>
              <button class="mini-btn" @click="togglePublish(p)">
                {{ p.status === 'published' ? t('admin.unpublish') : t('admin.publish') }}
              </button>
              <button class="mini-btn mini-danger" @click="remove(p)">{{ t('admin.delete') }}</button>
            </td>
          </tr>
          <tr v-if="!busy && !pubs.length">
            <td colspan="5" class="empty-state">{{ t('admin.pubEmpty') }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- editor -->
    <div v-else class="pub-editor">
      <div class="pub-editor-grid">
        <div class="pub-form">
          <div class="pub-langs">
            <button
              v-for="l in LANGS" :key="l" class="chip" :class="{ active: langTab === l }"
              @click="langTab = l">{{ l.toUpperCase() }}</button>
          </div>

          <label>
            {{ t('admin.pubSlug') }} (en)
            <input v-model="editing.slug" type="text" placeholder="green-march-1975" />
          </label>
          <label>
            {{ t('admin.pubCategory') }}
            <select v-model="editing.category">
              <option v-for="c in CATEGORIES" :key="c" :value="c">{{ c }}</option>
            </select>
          </label>

          <label>
            {{ t('admin.pubTitleCol') }} ({{ langTab }})
            <input v-model="editing.title[langTab]" type="text" />
          </label>
          <label>
            {{ t('admin.pubExcerpt') }} ({{ langTab }})
            <textarea v-model="editing.excerpt[langTab]" rows="2"></textarea>
          </label>
          <label>
            {{ t('admin.pubBody') }} ({{ langTab }}) — Markdown
            <textarea v-model="editing.body_md[langTab]" rows="14" class="pub-md"></textarea>
          </label>

          <label>
            {{ t('admin.pubCover') }} (URL)
            <input v-model="editing.cover_image" type="url" placeholder="/assets/publications/…" />
          </label>
          <label>
            {{ t('admin.pubCredit') }}
            <input v-model="editing.cover_credit" type="text" placeholder="Wikimedia Commons · CC BY-SA" />
          </label>

          <div class="pub-editor-actions">
            <button class="btn btn-accent" @click="save">{{ t('admin.save') }}</button>
            <button class="btn btn-secondary" @click="editing = null">{{ t('admin.cancel') }}</button>
          </div>
        </div>

        <aside class="pub-preview">
          <h3>{{ editing.title[langTab] || t('admin.pubPreview') }}</h3>
          <!-- eslint-disable-next-line vue/no-v-html — markdown is escaped in tinymd -->
          <div class="prose" v-html="previewHtml"></div>
        </aside>
      </div>
    </div>
  </div>
</template>

<style scoped>
.admin-view { display: flex; flex-direction: column; gap: 1rem; }
.admin-view-head { display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap; }
.admin-table { width: 100%; border-collapse: collapse; background: var(--paper-light); border: 1px solid var(--line); border-radius: var(--radius); overflow: hidden; }
.admin-table th { text-align: start; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.06em; color: var(--ink-soft); padding: 0.7rem 0.9rem; border-bottom: 1px solid var(--line); }
.admin-table td { padding: 0.7rem 0.9rem; border-bottom: 1px solid var(--line); font-size: 0.9rem; vertical-align: middle; }
.admin-table tr:last-child td { border-bottom: 0; }
.pub-slug { display: block; color: var(--ink-soft); font-size: 0.78rem; }
.badge-pub { background: var(--moss); color: var(--paper-light); }
.pub-actions { display: flex; gap: 0.35rem; flex-wrap: wrap; }
.mini-danger { color: var(--terracotta-deep); }
.pub-editor-grid { display: grid; grid-template-columns: minmax(320px, 1.4fr) minmax(280px, 1fr); gap: 1.2rem; align-items: start; }
.pub-form { background: var(--paper-light); border: 1px solid var(--line); border-radius: var(--radius-lg); padding: 1.2rem; display: flex; flex-direction: column; gap: 0.8rem; }
.pub-form label { display: flex; flex-direction: column; gap: 0.3rem; font-size: 0.82rem; font-weight: 700; color: var(--ink-soft); }
.pub-form input, .pub-form textarea, .pub-form select { font: inherit; font-weight: 400; padding: 0.6em 0.8em; border: 1px solid var(--line-strong); border-radius: 12px; background: var(--paper); color: var(--ink); }
.pub-langs { display: flex; gap: 0.35rem; flex-wrap: wrap; }
.pub-editor-actions { display: flex; gap: 0.6rem; }
.pub-preview { background: var(--paper-light); border: 1px solid var(--line); border-radius: var(--radius-lg); padding: 1.2rem; max-height: 640px; overflow: auto; }
.pub-preview h3 { font-family: var(--serif); margin-bottom: 0.6rem; }
@media (max-width: 900px) { .pub-editor-grid { grid-template-columns: 1fr; } }
</style>
