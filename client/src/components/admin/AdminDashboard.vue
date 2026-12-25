<script setup>
/**
 * Statistics dashboard — pure-SVG charts over the cookieless first-party
 * visit data (devices, sources, top pages, referrers, languages, countries).
 * GA4 remains the deep-dive tool; this gives the at-a-glance overview.
 */
import { ref, onMounted, computed } from 'vue';
import { useI18n } from '../../composables/useI18n.js';
import { adminApi } from '../../lib/adminApi.js';

const { t } = useI18n();
const stats = ref(null);
const days = ref(30);
const busy = ref(true);
const error = ref('');

async function load() {
  busy.value = true;
  error.value = '';
  try {
    const res = await adminApi.stats(days.value);
    stats.value = res.stats;
  } catch (e) {
    error.value = t('admin.statsError');
  } finally {
    busy.value = false;
  }
}
onMounted(load);

const devicePct = computed(() => {
  const d = stats.value?.devices || [];
  const total = d.reduce((a, b) => a + b.count, 0) || 1;
  return d.map((x) => ({ ...x, pct: Math.round((x.count / total) * 100) }));
});
const sourcePct = computed(() => {
  const d = stats.value?.sources || [];
  const total = d.reduce((a, b) => a + b.count, 0) || 1;
  return d.map((x) => ({ ...x, pct: Math.round((x.count / total) * 100) }));
});

const deviceIcon = { phone: '📱', pc: '🖥️', tablet: '💻' };

const maxDay = computed(() => Math.max(1, ...(stats.value?.series || []).map((s) => s.count)));
</script>

<template>
  <div class="admin-view">
    <header class="admin-view-head">
      <h2>{{ t('admin.statsTitle') }}</h2>
      <div class="admin-days">
        <button v-for="d in [7, 30, 90]" :key="d" class="chip" :class="{ active: days === d }" @click="days = d; load()">
          {{ d }} {{ t('admin.days') }}
        </button>
      </div>
    </header>

    <p v-if="busy" class="admin-loading">{{ t('admin.loading') }}</p>
    <p v-else-if="error" class="admin-error">{{ error }}</p>

    <template v-else-if="stats">
      <div class="stat-cards">
        <div class="stat-card">
          <strong>{{ stats.total.toLocaleString() }}</strong>
          <span>{{ t('admin.totalVisits') }}</span>
        </div>
        <div class="stat-card" v-for="d in devicePct.slice(0, 3)" :key="d.label">
          <strong>{{ d.pct }}%</strong>
          <span>{{ deviceIcon[d.label] || '📡' }} {{ d.label }} · {{ d.count }}</span>
        </div>
      </div>

      <!-- visits over time -->
      <div class="chart-card">
        <h3>{{ t('admin.visitsOverTime') }}</h3>
        <svg class="chart-line" :viewBox="`0 0 720 160`" preserveAspectRatio="none" role="img"
          :aria-label="t('admin.visitsOverTime')">
          <polyline
            :points="(stats.series || []).map((s, i) => `${(i / Math.max(1, (stats.series || []).length - 1)) * 700 + 10},${150 - (s.count / maxDay) * 130}`).join(' ')"
            fill="none" stroke="#c65b40" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" />
          <polygon
            :points="`10,150 ${(stats.series || []).map((s, i) => `${(i / Math.max(1, (stats.series || []).length - 1)) * 700 + 10},${150 - (s.count / maxDay) * 130}`).join(' ')} 710,150`"
            fill="rgba(194,94,63,.10)" />
        </svg>
        <div class="chart-axis">
          <span>{{ stats.series?.[0]?.day }}</span>
          <span>{{ stats.series?.[stats.series.length - 1]?.day }}</span>
        </div>
      </div>

      <div class="chart-grid">
        <!-- sources -->
        <div class="chart-card">
          <h3>{{ t('admin.bySource') }}</h3>
          <div v-for="s in sourcePct" :key="s.label" class="bar-row">
            <span class="bar-label">{{ s.label }}</span>
            <div class="bar-track"><i :style="{ width: s.pct + '%' }" /></div>
            <span class="bar-val">{{ s.count }}</span>
          </div>
          <p v-if="!sourcePct.length" class="empty-state">{{ t('admin.noData') }}</p>
        </div>

        <!-- devices -->
        <div class="chart-card">
          <h3>{{ t('admin.byDevice') }}</h3>
          <div v-for="d in devicePct" :key="d.label" class="bar-row">
            <span class="bar-label">{{ deviceIcon[d.label] || '📡' }} {{ d.label }}</span>
            <div class="bar-track"><i :style="{ width: d.pct + '%' }" /></div>
            <span class="bar-val">{{ d.count }}</span>
          </div>
          <p v-if="!devicePct.length" class="empty-state">{{ t('admin.noData') }}</p>
        </div>

        <!-- top pages -->
        <div class="chart-card">
          <h3>{{ t('admin.topPages') }}</h3>
          <ol class="rank-list">
            <li v-for="p in stats.pages" :key="p.label">
              <span class="rank-label">{{ p.label }}</span>
              <span class="bar-val">{{ p.count }}</span>
            </li>
          </ol>
          <p v-if="!stats.pages?.length" class="empty-state">{{ t('admin.noData') }}</p>
        </div>

        <!-- referrers -->
        <div class="chart-card">
          <h3>{{ t('admin.topReferrers') }}</h3>
          <ol class="rank-list">
            <li v-for="r in stats.referrers" :key="r.label">
              <span class="rank-label">{{ r.label }}</span>
              <span class="bar-val">{{ r.count }}</span>
            </li>
          </ol>
          <p v-if="!stats.referrers?.length" class="empty-state">{{ t('admin.noData') }}</p>
        </div>

        <!-- languages -->
        <div class="chart-card">
          <h3>{{ t('admin.byLanguage') }}</h3>
          <div v-for="l in stats.langs" :key="l.label" class="bar-row">
            <span class="bar-label">{{ l.label }}</span>
            <div class="bar-track"><i :style="{ width: Math.round((l.count / (stats.total || 1)) * 100) + '%' }" /></div>
            <span class="bar-val">{{ l.count }}</span>
          </div>
          <p v-if="!stats.langs?.length" class="empty-state">{{ t('admin.noData') }}</p>
        </div>

        <!-- countries -->
        <div class="chart-card">
          <h3>{{ t('admin.byCountry') }}</h3>
          <div v-for="c in stats.countries" :key="c.label" class="bar-row">
            <span class="bar-label">{{ c.label }}</span>
            <div class="bar-track"><i :style="{ width: Math.round((c.count / (stats.total || 1)) * 100) + '%' }" /></div>
            <span class="bar-val">{{ c.count }}</span>
          </div>
          <p v-if="!stats.countries?.length" class="empty-state">{{ t('admin.noData') }}</p>
        </div>
      </div>

      <p class="admin-footnote">{{ t('admin.statsNote') }}</p>
    </template>
  </div>
</template>

<style scoped>
.admin-view { display: flex; flex-direction: column; gap: 1.2rem; }
.admin-view-head { display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap; }
.admin-days { display: flex; gap: 0.4rem; }
.admin-loading { color: var(--ink-soft); }
.stat-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 0.8rem; }
.stat-card {
  background: var(--paper-light); border: 1px solid var(--line); border-radius: var(--radius);
  padding: 1rem 1.2rem; display: flex; flex-direction: column; gap: 0.2rem;
}
.stat-card strong { font-family: var(--serif); font-size: 1.7rem; color: var(--moss); }
.stat-card span { font-size: 0.85rem; color: var(--ink-soft); }
.chart-card {
  background: var(--paper-light); border: 1px solid var(--line); border-radius: var(--radius);
  padding: 1rem 1.2rem;
}
.chart-card h3 { font-size: 0.95rem; margin-bottom: 0.7rem; color: var(--moss-deep); }
.chart-line { width: 100%; height: 160px; display: block; }
.chart-axis { display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--ink-soft); }
.chart-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 0.8rem; }
.bar-row { display: grid; grid-template-columns: 110px 1fr 44px; align-items: center; gap: 0.6rem; padding: 0.22rem 0; font-size: 0.85rem; }
.bar-label { color: var(--ink-soft); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.bar-track { height: 8px; background: var(--paper-deep); border-radius: 999px; overflow: hidden; }
.bar-track i { display: block; height: 100%; background: var(--moss); border-radius: 999px; }
.bar-val { text-align: end; font-variant-numeric: tabular-nums; color: var(--ink); }
.rank-list { list-style: none; margin: 0; padding: 0; }
.rank-list li { display: flex; justify-content: space-between; gap: 1rem; padding: 0.28rem 0; border-bottom: 1px dashed var(--line); font-size: 0.87rem; }
.rank-list li:last-child { border-bottom: 0; }
.rank-label { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.admin-footnote { font-size: 0.78rem; color: var(--ink-soft); }
</style>
