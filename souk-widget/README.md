# Souk map widget (Vue 3)

An embeddable map of Souk El Had (Agadir), rebuilt as a Vue 3 + Vite app with Leaflet. No Next.js, no React, no site header, no footer, no credits, no logo icon and no favicon.

## Install and build

```bash
cd souk-widget
npm install
npm run dev      # local dev server
npm run build    # builds the embeddable files into dist/
```

## Embed with an iframe

1. Run `npm run build`.
2. Upload the contents of `souk-widget/dist/` to your website, for example to `https://example.com/souk-widget/`.
3. Paste this in your page:

```html
<div class="souk-widget">
  <iframe src="/souk-widget/index.html" title="Map of Souk El Had, Agadir"
    loading="lazy" style="width:100%;height:600px;border:0;"></iframe>
</div>
```

All paths are relative, so the folder works from any subfolder. `embed-example.html` shows the iframe demo (serve it through a web server, not `file://`).

## Use the Vue component in a Vue app

Copy these files into your Vue project:

- `src/SoukMapWidget.vue`
- `src/i18n.js`
- `src/style.css`
- `src/data/souk-data.json`

Then install Leaflet and use the component:

```bash
npm install leaflet
```

```vue
<script setup>
import 'leaflet/dist/leaflet.css';
import './style.css';
import SoukMapWidget from './SoukMapWidget.vue';
</script>

<template>
  <div style="height: 600px">
    <SoukMapWidget />
  </div>
</template>
```

The component fills its parent, so give the parent a height.

## What it does

- Leaflet map drawn from local data: 407 coloured stall/hall blocks, aisles, market outline, west yard, outer streets and buildings, 15 zone chips, 16 gate markers, service markers.
- Search panel with Categories and Gates tabs, text search across category names and gate names, category filter that highlights covered zones, category rail at the bottom, map key, zoom/reset, locate button, detail cards with nearest gates or zones, and a Google Maps walking link.
- Languages: English, French and Arabic (RTL). The language comes from the browser and can be saved in `localStorage` as `souk-widget-lang`.
- No network calls: all map data, Leaflet, Vue and styles are bundled locally. No icon/favicon is included; the page uses a blank favicon to stop the browser from requesting `/favicon.ico`.
- Data source: OpenStreetMap snapshot (2026-09-24) and the gate-plan guide data from the mirror. OpenStreetMap data is under ODbL and needs attribution when published. The code and data belong to the SoukMap owner; check permission before publishing.

## Files

```
index.html                  Vite entry page (no icon)
src/main.js                 Vue bootstrap
src/App.vue                 mounts SoukMapWidget
src/SoukMapWidget.vue       the widget component
src/i18n.js                 UI strings and helpers (en / fr / ar)
src/style.css               widget styles
src/data/souk-data.json     precomputed map data (from the mirror)
dist/                       built embeddable files
embed-example.html          iframe demo
```
