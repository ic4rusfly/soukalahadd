<script setup>
/**
 * ZelligeMark — the khatam (eight-pointed star) of Moroccan zellige, drawn
 * as two squares, one rotated 45°, set on a glazed tile. Pure SVG so it
 * stays crisp at any size and follows the theme via CSS variables.
 */
defineProps({
  size: { type: Number, default: 40 },
});
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 48 48"
    fill="none"
    role="img"
    aria-hidden="true"
  >
    <rect x="1" y="1" width="46" height="46" rx="12" fill="var(--terracotta)" />
    <rect x="13" y="13" width="22" height="22" stroke="var(--saffron)" stroke-width="2.4" />
    <rect
      x="13"
      y="13"
      width="22"
      height="22"
      stroke="var(--saffron)"
      stroke-width="2.4"
      transform="rotate(45 24 24)"
    />
    <circle cx="24" cy="24" r="2.6" fill="var(--saffron)" />
  </svg>
</template>
