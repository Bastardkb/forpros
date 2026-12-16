import { computed } from 'vue'
import { createI18n, useI18n } from 'vue-i18n'
import de from './locales/de.json'
import en from './locales/en.json'
import es from './locales/es.json'
import fr from './locales/fr.json'
import nl from './locales/nl.json'

export const SUPPORTED_LOCALES = ['en', 'nl', 'de', 'fr', 'es'] as const
export type AppLocale = (typeof SUPPORTED_LOCALES)[number]

const DEFAULT_LOCALE: AppLocale = 'en'
const STORAGE_KEY = 'lang'
const URL_PARAM = 'lang'

// Accepts "nl", "NL", "nl-BE", "nl_BE"; returns null for anything unsupported.
function toSupported(value: string | null | undefined): AppLocale | null {
  if (!value) return null
  const base = value.trim().toLowerCase().split(/[-_]/)[0]
  return (SUPPORTED_LOCALES as readonly string[]).includes(base!) ? (base as AppLocale) : null
}

function readStorage(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY)
  } catch {
    return null // storage disabled (private mode, blocked cookies, sandboxed iframe)
  }
}

function writeStorage(locale: AppLocale) {
  try {
    window.localStorage.setItem(STORAGE_KEY, locale)
  } catch {
    // ignore: the choice still lives in the URL for this visit
  }
}

// Order: ?lang= in the URL, then localStorage, then the browser language, then English.
function detectLocale(): AppLocale {
  const fromUrl = toSupported(new URLSearchParams(window.location.search).get(URL_PARAM))
  if (fromUrl) return fromUrl
  const fromStorage = toSupported(readStorage())
  if (fromStorage) return fromStorage
  const browser = [...(navigator.languages ?? []), navigator.language]
  for (const lang of browser) {
    const match = toSupported(lang)
    if (match) return match
  }
  return DEFAULT_LOCALE
}

export const i18n = createI18n({
  legacy: false,
  locale: detectLocale(),
  fallbackLocale: DEFAULT_LOCALE,
  messages: { en, nl, de, fr, es },
})

// Keeps <html lang>, the tab title and the meta description in the current language.
function applyToDocument(locale: AppLocale) {
  const { t } = i18n.global
  document.documentElement.lang = locale
  document.title = t('meta.title')
  document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'))
}

export function setLocale(value: string) {
  const locale = toSupported(value)
  if (!locale) return
  i18n.global.locale.value = locale
  applyToDocument(locale)
  writeStorage(locale)
  const url = new URL(window.location.href)
  url.searchParams.set(URL_PARAM, locale)
  window.history.replaceState(window.history.state, '', url)
}

// Applies the detected language on startup without saving it or rewriting the URL,
// so a shared ?lang= link does not overwrite the visitor's own saved choice.
applyToDocument(i18n.global.locale.value as AppLocale)

// Prices in EUR, formatted for the current language (e.g. €299, € 299, 299 €).
export function useFormatPrice() {
  const { locale } = useI18n()
  const formatter = computed(
    () =>
      new Intl.NumberFormat(locale.value, {
        style: 'currency',
        currency: 'EUR',
        maximumFractionDigits: 0,
      }),
  )
  return (amount: number) => formatter.value.format(amount)
}
