<script setup>
/**
 * BrandLogo — the Souk El Had mark: a terracotta tile, a cream horseshoe
 * arch opening, the saffron khatam (eight-pointed star) hanging in it and
 * a moss ground bar. Fixed brand colours so the mark reads identically in
 * both themes, on any surface.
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
    <!-- glazed tile -->
    <rect x="2" y="2" width="60" height="60" rx="15" fill="#b95b3f" />
    <rect x="2" y="2" width="60" height="60" rx="15" stroke="#98432f" stroke-width="2.5" />
    <!-- khatam star hanging in the arch: two squares, one rotated 45° -->
    <g stroke="#f0bb66" stroke-width="2.6" stroke-linejoin="miter">
      <rect x="26.2" y="10.2" width="11.6" height="11.6" />
      <rect x="26.2" y="10.2" width="11.6" height="11.6" transform="rotate(45 32 16)" />
    </g>
    <!-- horseshoe arch opening -->
    <path d="M21 50 V34.5 A11 13.5 0 1 1 43 34.5 V50 Z" fill="#fcfaf6" />
    <!-- moss ground -->
    <rect x="15" y="50" width="34" height="5" rx="2.5" fill="#34483a" />
  </svg>
</template>
