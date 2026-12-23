<script setup>
/**
 * Pocket guide — a print-optimised A5 sheet visitors can save as PDF
 * (browser print → PDF) and carry into the souk. Content in all six
 * languages; RTL-safe via the normal dir handling.
 */
import { useI18n } from '../composables/useI18n.js';
import { useSeo, breadcrumbJsonld, crumbs } from '../composables/useSeo.js';

const { t, lang, tlist, tarr } = useI18n();

useSeo({
  title: `${t('pocket.title')} · Souk El Had, Agadir`,
  description: t('pocket.description'),
  path: `/${lang.value}/pocket-guide`,
  jsonld: [
    breadcrumbJsonld(crumbs(lang.value, t, [{ name: t('pocket.title'), path: `/${lang.value}/pocket-guide` }])),
  ],
});

const phrases = tlist('phrases');

const gates = [
  ['Bab Demnat', 'pocket.gates.demnat'],
  ['Bab Tombouctou', 'pocket.gates.tombouctou'],
  ['Bab Taroudant', 'pocket.gates.taroudant'],
  ['Bab Tiznit', 'pocket.gates.tiznit'],
  ['Bab Zagora', 'pocket.gates.zagora'],
];

function printSheet() {
  window.print();
}
</script>

<template>
  <main class="container page">
    <header class="page-head pocket-head">
      <h1>{{ t('pocket.title') }}</h1>
      <p class="lede">{{ t('pocket.intro') }}</p>
      <button class="btn btn-accent pocket-print" type="button" @click="printSheet">
        🖨️ {{ t('pocket.print') }}
      </button>
      <p class="pocket-hint">{{ t('pocket.hint') }}</p>
    </header>

    <div class="pocket-sheet">
      <section class="pocket-col">
        <h2>{{ t('pocket.essentialsTitle') }}</h2>
        <ul>
          <li v-for="(line, i) in tarr('pocket.essentials')" :key="i">{{ line }}</li>
        </ul>
        <h2>{{ t('pocket.phrasesTitle') }}</h2>
        <ul class="pocket-phrases">
          <li v-for="p in phrases.slice(0, 5)" :key="p.latin">
            <strong>{{ p.arabic }}</strong>
            <span>{{ p.latin }} — {{ p.meaning }}</span>
          </li>
        </ul>
      </section>

      <section class="pocket-col">
        <h2>{{ t('pocket.gatesTitle') }}</h2>
        <ul>
          <li v-for="g in gates" :key="g[0]">
            <strong>{{ g[0] }}</strong> — {{ t(g[1]) }}
          </li>
        </ul>
        <h2>{{ t('pocket.bargainTitle') }}</h2>
        <p>{{ t('pocket.bargainText') }}</p>
        <h2>{{ t('pocket.emergencyTitle') }}</h2>
        <ul>
          <li><strong>19</strong> — {{ t('pocket.police') }}</li>
          <li><strong>15</strong> — {{ t('pocket.ambulance') }}</li>
        </ul>
        <p class="pocket-map">{{ t('pocket.mapLine') }}</p>
      </section>
    </div>
  </main>
</template>
