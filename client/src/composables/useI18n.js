import { inject } from 'vue';

/** Access the i18n context provided by App.vue. */
export function useI18n() {
  const i18n = inject('i18n', null);
  if (!i18n) throw new Error('i18n was not provided by App');
  return i18n;
}
