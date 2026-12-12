import 'i18next'
import type en from './locales/en.json'

// Makes t() reject keys that do not exist in en.json.
declare module 'i18next' {
  interface CustomTypeOptions {
    resources: { translation: typeof en }
  }
}
