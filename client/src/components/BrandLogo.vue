<script setup>
/**
 * BrandLogo v2 — "Gate in the Star".
 * A deep-moss glazed tile; inside, a saffron square and a terracotta
 * diamond overlap into a layered khatam (eight-pointed star); the cream
 * horseshoe gate is punched through the centre with a tiny saffron
 * lantern hanging in it. Fixed brand colours — identical in both themes.
 */
defineProps({
  size: { type: Number, default: 40 },
});
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 64 64"
    fill="none"
    role="img"
    aria-hidden="true"
  >
    <!-- glazed moss tile -->
    <rect x="2" y="2" width="60" height="60" rx="16" fill="#3a5744" />
    <rect x="2" y="2" width="60" height="60" rx="16" stroke="#26402f" stroke-width="2.5" />
    <!-- khatam layers: saffron square under a rotated terracotta diamond -->
    <rect x="18" y="18" width="28" height="28" fill="#f4bd5d" />
    <rect x="18" y="18" width="28" height="28" transform="rotate(45 32 32)" fill="#c25e3f" />
    <!-- cream gate punched through the centre -->
    <path d="M26.5 45 V37.5 A5.5 7 0 1 1 37.5 37.5 V45 Z" fill="#fffdf8" />
    <!-- lantern dot inside the gate -->
    <circle cx="32" cy="41" r="2.1" fill="#f4bd5d" />
  </svg>
</template>
