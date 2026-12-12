import i18n, { type Resource, type ResourceKey } from 'i18next'
import { initReactI18next } from 'react-i18next'

export const DEFAULT_LANGUAGE = 'en'
export const LANGUAGE_STORAGE_KEY = 'coffee-finder:language'

// Every file in ./locales becomes an available language. To add one, add its JSON file.
const files = import.meta.glob<ResourceKey>('./locales/*.json', { eager: true, import: 'default' })
const resources: Resource = Object.fromEntries(
  Object.entries(files).map(([path, translation]) => [path.replace(/^.*\/(.+)\.json$/, '$1'), { translation }]),
)

/** Language codes, with the default first. */
export const languages = [DEFAULT_LANGUAGE, ...Object.keys(resources).filter((code) => code !== DEFAULT_LANGUAGE).sort()]

/** The language's own name, for example "Tiếng Việt" for vi. */
export function getLanguageName(code: string): string {
  const name = new Intl.DisplayNames([code], { type: 'language' }).of(code) ?? code
  return name.charAt(0).toLocaleUpperCase(code) + name.slice(1)
}

export function readLanguage(): string {
  try {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY)
    return stored && languages.includes(stored) ? stored : DEFAULT_LANGUAGE
  } catch {
    return DEFAULT_LANGUAGE
  }
}

export function changeLanguage(language: string) {
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
  } catch {
    // The choice still applies to this visit.
  }
  return i18n.changeLanguage(language)
}

i18n.on('languageChanged', (language) => {
  document.documentElement.lang = language
  document.documentElement.dir = i18n.dir(language)
})

void i18n.use(initReactI18next).init({
  resources,
  lng: readLanguage(),
  fallbackLng: DEFAULT_LANGUAGE,
  initAsync: false,
  interpolation: { escapeValue: false },
})

export default i18n
