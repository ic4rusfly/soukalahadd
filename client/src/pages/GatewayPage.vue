<script setup>
import { onMounted } from 'vue';
import { LANGS } from '../i18n/index.js';
import { preferredLang } from '../router/index.js';
import { useSeo } from '../composables/useSeo.js';

useSeo({
  title: 'Souk El Had, Agadir — Visitor Guide',
  description: 'Choose your language for the Souk El Had visitor guide.',
  path: '/',
  noindex: true,
});

onMounted(() => {
  window.location.replace(`/${preferredLang()}`);
});
</script>

<template>
  <div class="container section empty-state">
    <h1>🧺 Souk El Had · Agadir</h1>
    <p>Choosing your language…</p>
    <nav class="chip-row" style="justify-content: center" aria-label="Languages">
      <a v-for="l in LANGS" :key="l.code" class="chip" :href="`/${l.code}`" :lang="l.code">
        {{ l.label }}
      </a>
    </nav>
  </div>
</template>
