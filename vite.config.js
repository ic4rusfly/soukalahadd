import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { fileURLToPath, URL } from 'node:url';

// Two builds share this config:
//  - client build  → dist/          (browser bundle + index.html shell)
//  - SSR build     → dist-ssr/      (entry-server.js for the prerenderer)
export default defineConfig(({ isSsrBuild }) => ({
  root: 'client',
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./client/src', import.meta.url)),
      '~shared': fileURLToPath(new URL('./shared', import.meta.url)),
    },
  },
  // Repo-root public/ (fonts, images, markdown articles) is served at / and
  // copied into dist/ on build.
  publicDir: fileURLToPath(new URL('./public', import.meta.url)),
  build: {
    outDir: isSsrBuild
      ? fileURLToPath(new URL('./dist-ssr', import.meta.url))
      : fileURLToPath(new URL('./dist', import.meta.url)),
    emptyOutDir: true,
    sourcemap: false,
    target: 'es2020',
  },
  ssr: {
    // Bundle leaflet etc. so the SSR build stays self-contained.
    noExternal: [],
  },
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://127.0.0.1:3001',
    },
  },
}));
