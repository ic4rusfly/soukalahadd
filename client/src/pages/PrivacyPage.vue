<script setup>
import { useI18n } from '../composables/useI18n.js';
import { useSeo, breadcrumbJsonld, crumbs } from '../composables/useSeo.js';

const { t, lang } = useI18n();

useSeo({
  title: `${t('privacy.title')} · Souk El Had`,
  description: t('privacy.description'),
  path: `/${lang.value}/privacy`,
  jsonld: [
    breadcrumbJsonld(crumbs(lang.value, t, [{ name: t('privacy.title'), path: `/${lang.value}/privacy` }])),
  ],
});

const sections = [
  { id: 'information', title: 'privacy.informationTitle', paras: ['privacy.information1', 'privacy.information2', 'privacy.information3'] },
  { id: 'cookies', title: 'privacy.cookiesTitle', paras: ['privacy.cookies1', 'privacy.cookies2'] },
  { id: 'ads', title: 'privacy.adsTitle', paras: ['privacy.ads1', 'privacy.ads2'] },
  { id: 'links', title: 'privacy.linksTitle', paras: ['privacy.links', 'privacy.youtubeNote'] },
  { id: 'choices', title: 'privacy.choicesTitle', paras: ['privacy.choices', 'privacy.termsLead'] },
];
</script>

<template>
  <div>
    <header class="page-head">
      <div class="container">
        <p class="kicker">{{ t('footer.privacy') }}</p>
        <h1>{{ t('privacy.title') }}</h1>
        <p class="lede">{{ t('privacy.lede') }}</p>
        <p class="hero-footnote">{{ t('privacy.updated') }}</p>
      </div>
    </header>

    <section class="section">
      <div class="container prose">
        <section v-for="s in sections" :id="s.id" :key="s.id" style="margin-bottom: 2rem">
          <h2>{{ t(s.title) }}</h2>
          <p v-for="p in s.paras" :key="p">{{ t(p) }}</p>
          <p v-if="s.id === 'links'">
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">
              {{ t('privacy.youtubeLink') }} ↗
            </a>
          </p>
          <p v-if="s.id === 'choices'">
            <RouterLink :to="`/${lang}/terms`">{{ t('privacy.termsLink') }}</RouterLink>
          </p>
        </section>

        <RouterLink class="btn btn-secondary" :to="`/${lang}`">← {{ t('misc.backHome') }}</RouterLink>
      </div>
    </section>
  </div>
</template>
