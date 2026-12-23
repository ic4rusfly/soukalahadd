/**
 * Dual light/dark theme ("warm medina" / "night medina").
 * Persisted in localStorage('site-theme'); falls back to the OS preference.
 * The inline bootstrap in index.html already set data-theme before paint —
 * this composable owns the toggle and keeps <meta name="theme-color"> in sync.
 */
import { ref } from 'vue';

const STORAGE_KEY = 'site-theme';
const theme = ref('light');

function systemDark() {
  return typeof window !== 'undefined'
    && window.matchMedia
    && window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function apply(value) {
  theme.value = value;
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.theme = value;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', value === 'dark' ? '#201c16' : '#f7f4ed');
  }
}

export function useTheme() {
  if (typeof window !== 'undefined' && !document.documentElement.dataset.theme) {
    apply(window.localStorage.getItem(STORAGE_KEY) || (systemDark() ? 'dark' : 'light'));
  }
  const toggle = () => {
    const next = theme.value === 'dark' ? 'light' : 'dark';
    apply(next);
    try { window.localStorage.setItem(STORAGE_KEY, next); } catch { /* private mode */ }
  };
  return { theme, toggle };
}
