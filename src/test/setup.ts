import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'
import i18n, { DEFAULT_LANGUAGE } from '../i18n'
import { cleanup } from '@testing-library/react'

afterEach(async () => {
  cleanup()
  localStorage.clear()
  await i18n.changeLanguage(DEFAULT_LANGUAGE)
})
