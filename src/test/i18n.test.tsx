import { act, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from '../App'
import { CafeDataProvider } from '../context/CafeDataContext'
import { FavoritesProvider } from '../context/FavoritesContext'
import { LocationProvider } from '../context/LocationContext'
import { DISTANCE_UNIT_STORAGE_KEY, PreferencesProvider, readDistanceUnit } from '../context/PreferencesContext'
import { ToastProvider } from '../context/ToastContext'
import { WebsiteConfigProvider } from '../context/WebsiteConfigContext'
import i18n, { changeLanguage, DEFAULT_LANGUAGE, getLanguageName, LANGUAGE_STORAGE_KEY, languages, readLanguage } from '../i18n'

/** Maps each key, without its plural suffix, to the placeholders it uses. */
function flatten(value: object, prefix = ''): Record<string, string> {
  return Object.fromEntries(Object.entries(value).flatMap(([key, item]: [string, unknown]) => {
    if (item && typeof item === 'object') return Object.entries(flatten(item, `${prefix}${key}.`))
    const text = String(item)
    expect(text.trim(), `${prefix}${key} is empty`).not.toBe('')
    return [[`${prefix}${key}`.replace(/_(zero|one|two|few|many|other)$/, ''), [...text.matchAll(/{{(\w+)/g)].map((match) => match[1]).sort().join()]]
  }))
}

function renderApp(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}><PreferencesProvider><ToastProvider><CafeDataProvider><WebsiteConfigProvider><LocationProvider><FavoritesProvider><App /></FavoritesProvider></LocationProvider></WebsiteConfigProvider></CafeDataProvider></ToastProvider></PreferencesProvider></MemoryRouter>,
  )
}

describe('translations', () => {
  it.each(languages)('%s has the same keys and placeholders as the default language', (language) => {
    expect(flatten(i18n.getResourceBundle(language, 'translation'))).toEqual(flatten(i18n.getResourceBundle(DEFAULT_LANGUAGE, 'translation')))
  })

  it('names each language in that language', () => {
    expect(getLanguageName('en')).toBe('English')
    expect(getLanguageName('vi')).toBe('Tiếng Việt')
  })
})

describe('language selection', () => {
  it('uses English by default and ignores unknown stored languages', () => {
    expect(readLanguage()).toBe('en')
    localStorage.setItem(LANGUAGE_STORAGE_KEY, 'xx')
    expect(readLanguage()).toBe('en')
  })

  it('switches the page, the document language and the stored choice', async () => {
    renderApp()
    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent('Find a cafe')
    fireEvent.change(screen.getByLabelText('Language'), { target: { value: 'vi' } })
    expect(await screen.findByText('Tìm quán cà phê cho nhịp riêng của bạn.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Hà Nội' })).toBeInTheDocument()
    expect(document.documentElement.lang).toBe('vi')
    expect(localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('vi')
  })

  it('sets right-to-left direction for languages that need it', async () => {
    await act(async () => { await changeLanguage('ar') })
    expect(document.documentElement.dir).toBe('rtl')
    await act(async () => { await changeLanguage('en') })
    expect(document.documentElement.dir).toBe('ltr')
  })
})

describe('distance unit', () => {
  it('follows the region until the visitor chooses', () => {
    expect(readDistanceUnit('en-US')).toBe('mi')
    expect(readDistanceUnit('en-AU')).toBe('km')
    expect(readDistanceUnit('vi')).toBe('km')
    localStorage.setItem(DISTANCE_UNIT_STORAGE_KEY, 'km')
    expect(readDistanceUnit('en-US')).toBe('km')
  })

  it('converts the search radius to the chosen unit', async () => {
    localStorage.setItem(DISTANCE_UNIT_STORAGE_KEY, 'km')
    renderApp('/explore')
    // From central London, Camden is 3.7 km (2.3 mi) away.
    fireEvent.change(await screen.findByLabelText('Radius'), { target: { value: '3' } })
    expect(screen.queryByText('Serene Workspace')).not.toBeInTheDocument()
    fireEvent.change(screen.getByLabelText('Distance unit'), { target: { value: 'mi' } })
    expect(screen.getByText('Serene Workspace')).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Within 3 mi' })).toBeInTheDocument()
  })
})
