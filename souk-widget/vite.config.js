import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// Relative base so the built widget works from any folder on a static host.
export default defineConfig({
  plugins: [vue()],
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    target: 'es2020',
    cssCodeSplit: false,
  },
});
