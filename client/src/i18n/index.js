import { computed } from 'vue'
import core from './core.json'
import ui from './ui.json'
import pages from './pages.json'
import mapStrings from './map.json'
import directions from './directions.json'
import structured from './structured.json'

export const LANGS = [
  { code: 'en', label: 'English', dir: 'ltr' },
  { code: 'fr', label: 'Français', dir: 'ltr' },
  { code: 'ar', label: 'العربية', dir: 'rtl' },
  { code: 'es', label: 'Español', dir: 'ltr' },
  { code: 'de', label: 'Deutsch', dir: 'ltr' },
  { code: 'it', label: 'Italiano', dir: 'ltr' },
  { code: 'pt', label: 'Português', dir: 'ltr' },
  { code: 'ru', label: 'Русский', dir: 'ltr' },
  { code: 'zh', label: '中文', dir: 'ltr' },
  { code: 'ja', label: '日本語', dir: 'ltr' },
  { code: 'ko', label: '한국어', dir: 'ltr' },
  { code: 'fa', label: 'فارسی', dir: 'rtl' },
  { code: 'tr', label: 'Türkçe', dir: 'ltr' },
  { code: 'nl', label: 'Nederlands', dir: 'ltr' },
  { code: 'hi', label: 'हिन्दी', dir: 'ltr' },
]

export const DEFAULT_LANG = 'en'
export const LANG_CODES = LANGS.map(l => l.code)

/** Build a merged flat dictionary for one language (falls back to English). */
const dicts = {}
function dict(lang) {
  if (!dicts[lang]) {
    const en = { ...core.en, ...ui.en, ...pages.en, ...mapStrings.en, ...directions.en }
    dicts[lang] = lang === 'en' ? en
      : { ...en, ...(core[lang] || {}), ...(ui[lang] || {}), ...(pages[lang] || {}), ...(mapStrings[lang] || {}), ...(directions[lang] || {}) }
  }
  return dicts[lang]
}

export function isLang(code) { return LANG_CODES.includes(code) }

export function dirOf(lang) { return lang === 'ar' || lang === 'fa' ? 'rtl' : 'ltr' }

/** Interpolate {placeholders} in a template string. */
export function interpolate(str, vars) {
  if (!vars) return str
  return str.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m))
}

/** createI18n(currentLangRef) → { lang, dir, t, tp, structured } */
export function createI18n(langRef, setLang) {
  const lang = computed(() => langRef.value)
  const dir = computed(() => dirOf(langRef.value))

  /** t('nav.map') — translated string for current language. */
  const t = (key, vars) => {
    const d = dict(langRef.value)
    const s = d[key] !== undefined ? d[key] : (core.en[key] !== undefined ? core.en[key] : key)
    return interpolate(s, vars)
  }

  /** tp(structured, 'market', 'spices', 'title') — language-aware nested data. */
  const tp = (group, id, field) => {
    const g = structured[group] || {}
    const row = (g[langRef.value] || g.en || []).find(r => r.id === id)
      || (g.en || []).find(r => r.id === id)
    return row ? (row[field] !== undefined ? row[field] : '') : ''
  }

  /** tlist('phrases') — language-aware list from structured data. */
  const tlist = (group) => {
    const g = structured[group] || {}
    return g[langRef.value] || g.en || []
  }

  /** tarr('pocket.essentials') — language-aware flat array from pages.json. */
  const tarr = (key) => {
    const d = dict(langRef.value)
    const v = d[key]
    return Array.isArray(v) ? v : (Array.isArray(pages.en[key]) ? pages.en[key] : [])
  }

  return { lang, dir, t, tp, tlist, tarr, structured, setLang }
}
