/**
 * Client entry — hydrates the prerendered HTML when present, mounts fresh
 * in dev (Vite serves the bare shell).
 */
import { createSSRApp, createApp } from 'vue';
import App from './App.vue';
import { createAppRouter } from './router/index.js';
import './styles/main.css';

async function start() {
  const router = createAppRouter();
  await router.push(window.location.pathname + window.location.search + window.location.hash);
  await router.isReady();

  const root = document.getElementById('app');
  const ssr = root && root.hasAttribute('data-ssr');
  const app = ssr ? createSSRApp(App) : createApp(App);
  app.use(router);
  app.mount('#app');

  // PWA: offline support for spotty tourist connectivity.
  if ('serviceWorker' in navigator && !/\/admin/.test(window.location.pathname)) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch(() => { /* no SW — site still works */ });
    });
  }
}

start();
