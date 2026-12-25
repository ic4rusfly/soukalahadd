<script setup>
/**
 * Google AdSense display unit.
 *
 * Renders nothing until ADSENSE_CLIENT is configured server-side (exposed
 * through /api/public-config). Reserves layout space so ads never shift
 * content (no CLS — SEO-safe). Works with manual slots (pass :slot-id from
 * the AdSense dashboard) or alongside Auto Ads.
 *
 * NOTE: the unit renders on the client only (after mount) — prerendered
 * pages stay ad-free, which keeps them fast and policy-friendly.
 */
import { ref, onMounted } from 'vue';

const props = defineProps({
  slotId: { type: String, default: '' },
  format: { type: String, default: 'auto' },
  label: { type: String, default: '' },
});

const client = ref('');
const ready = ref(false);
const el = ref(null);

onMounted(async () => {
  try {
    const res = await fetch('/api/public-config');
    const cfg = await res.json();
    client.value = cfg?.adsenseClient || '';
    if (!client.value) return;
    ready.value = true;
    await new Promise((r) => setTimeout(r));
    if (el.value && typeof window.adsbygoogle === 'undefined') {
      window.adsbygoogle = window.adsbygoogle || [];
    }
    if (el.value) window.adsbygoogle.push({});
  } catch {
    /* offline / not configured */
  }
});
</script>

<template>
  <div v-if="ready" class="ad-slot" :data-ad-label="label || undefined">
    <ins
      ref="el"
      class="adsbygoogle"
      style="display:block; min-height:120px; width:100%"
      :data-ad-client="client"
      :data-ad-slot="slotId || undefined"
      :data-ad-format="format"
      data-full-width-responsive="true"
    ></ins>
  </div>
</template>

<style scoped>
.ad-slot {
  margin: 2rem 0;
  min-height: 120px;
  clear: both;
}
</style>
