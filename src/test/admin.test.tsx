import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { validateCafeForm, type CafeFormValues } from '../components/admin/CafeForm'
import { CafeDataProvider, useCafeData } from '../context/CafeDataContext'
import { FavoritesProvider, FAVORITES_STORAGE_KEY, useFavorites } from '../context/FavoritesContext'
import { ToastProvider } from '../context/ToastContext'
import { defaultWebsiteConfig, readWebsiteConfig, WebsiteConfigProvider, useWebsiteConfig, WEBSITE_CONFIG_STORAGE_KEY } from '../context/WebsiteConfigContext'
import { mockCafes } from '../data/mockCafes'
import AdminEditorPage from '../pages/admin/AdminEditorPage'
import { CAFES_STORAGE_KEY, MockCafeRepository } from '../services/MockCafeRepository'

afterEach(() => vi.restoreAllMocks())

describe('Cafe repository', () => {
  it('creates, updates, deletes and resets without changing the sample data', async () => {
    const repository = new MockCafeRepository()
    const originalCount = mockCafes.length
    const cafe = { ...mockCafes[0], id: 'test-cafe', name: 'Test cafe' }
    await repository.createCafe(cafe)
    expect((await repository.getCafeById(cafe.id))?.name).toBe('Test cafe')
    await repository.updateCafe({ ...cafe, name: 'Edited cafe' })
    expect((await repository.getCafeById(cafe.id))?.name).toBe('Edited cafe')
    await repository.deleteCafe(cafe.id)
    expect(await repository.getCafeById(cafe.id)).toBeUndefined()
    await repository.resetCafes()
    expect(await repository.getCafes()).toHaveLength(originalCount)
    expect(mockCafes).toHaveLength(originalCount)
  })

  it('ignores broken data and reports failed writes', async () => {
    localStorage.setItem(CAFES_STORAGE_KEY, '{bad json')
    const repository = new MockCafeRepository()
    expect(await repository.getCafes()).toHaveLength(mockCafes.length)
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('blocked') })
    await expect(repository.createCafe({ ...mockCafes[0], id: 'write-fails' })).rejects.toThrow('blocked')
  })
})

describe('Cafe form validation', () => {
  it('accepts valid input and flags invalid fields', () => {
    const valid: CafeFormValues = { name: 'New cafe', description: 'A pleasant space', cityId: 'nairobi', district: 'Westlands', address: '1 New Road', latitude: '-1.26', longitude: '36.81', rating: '4.5', reviewCount: '10', image: 'https://example.com/cafe.jpg', open: '07:00', close: '22:00', priceMin: '250', priceMax: '600', amenities: ['wifi'] }
    expect(validateCafeForm(valid)).toEqual({})
    expect(validateCafeForm({ ...valid, name: '', latitude: '999', longitude: '', image: 'not-url', priceMin: '9', priceMax: '5' })).toEqual({ name: true, latitude: true, longitude: true, image: true, priceMax: true })
  })
})

function DataConsumer() {
  const { cafes, deleteCafe } = useCafeData(); const { favoriteIds } = useFavorites()
  return <><output aria-label="cafe-count">{cafes.length}</output><output aria-label="favorite-list">{favoriteIds.join(',')}</output><button onClick={() => deleteCafe('hn-amber')}>delete</button></>
}

describe('cafe data and favorites', () => {
  it('removes a deleted cafe from favorites', async () => {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(['hn-amber']))
    render(<ToastProvider><CafeDataProvider><FavoritesProvider><DataConsumer /></FavoritesProvider></CafeDataProvider></ToastProvider>)
    await waitFor(() => expect(screen.getByLabelText('cafe-count')).toHaveTextContent(String(mockCafes.length)))
    expect(screen.getByLabelText('favorite-list')).toHaveTextContent('hn-amber')
    fireEvent.click(screen.getByRole('button', { name: 'delete' }))
    await waitFor(() => expect(screen.getByLabelText('cafe-count')).toHaveTextContent(String(mockCafes.length - 1)))
    await waitFor(() => expect(screen.getByLabelText('favorite-list')).toHaveTextContent(''))
  })
})

function ConfigConsumer() { const { config } = useWebsiteConfig(); return <output aria-label="site-name">{config.siteName}</output> }

describe('website editor', () => {
  it('ignores broken settings', () => {
    localStorage.setItem(WEBSITE_CONFIG_STORAGE_KEY, JSON.stringify({ theme: 'unknown' }))
    expect(readWebsiteConfig()).toEqual(defaultWebsiteConfig)
  })

  it('applies a draft only after saving and can discard it', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    render(<ToastProvider><WebsiteConfigProvider><AdminEditorPage /><ConfigConsumer /></WebsiteConfigProvider></ToastProvider>)
    const name = screen.getByLabelText('Website name')
    fireEvent.change(name, { target: { value: 'Coffee Demo' } })
    expect(screen.getByLabelText('site-name')).toHaveTextContent('Coffee Finder')
    fireEvent.click(screen.getByRole('button', { name: 'Forest' }))
    fireEvent.click(screen.getByRole('button', { name: 'Save' }))
    await waitFor(() => expect(screen.getByLabelText('site-name')).toHaveTextContent('Coffee Demo'))
    await waitFor(() => expect(document.documentElement.dataset.theme).toBe('forest'))
    fireEvent.change(screen.getByLabelText('Website name'), { target: { value: 'Not saved' } })
    fireEvent.click(screen.getByRole('button', { name: 'Discard changes' }))
    expect(screen.getByLabelText('Website name')).toHaveValue('Coffee Demo')
  })

  it('keeps the saved settings when writing fails', () => {
    render(<ToastProvider><WebsiteConfigProvider><AdminEditorPage /><ConfigConsumer /></WebsiteConfigProvider></ToastProvider>)
    fireEvent.change(screen.getByLabelText('Website name'), { target: { value: 'Not saved' } })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('blocked') })
    fireEvent.click(screen.getByRole('button', { name: 'Save' }))
    expect(screen.getByLabelText('site-name')).toHaveTextContent('Coffee Finder')
  })
})
