import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { FAVORITES_STORAGE_KEY, FavoritesProvider, parseFavoriteIds, useFavorites } from '../context/FavoritesContext'
import { ToastProvider } from '../context/ToastContext'
import { CafeDataProvider } from '../context/CafeDataContext'

function Consumer() {
  const { favoriteIds, toggleFavorite } = useFavorites()
  return <><output aria-label="favorites">{favoriteIds.join(',')}</output><button onClick={() => toggleFavorite('hn-amber', 'Amber')}>toggle</button></>
}

function renderFavorites() {
  return render(<ToastProvider><CafeDataProvider><FavoritesProvider><Consumer /></FavoritesProvider></CafeDataProvider></ToastProvider>)
}

describe('favorites', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => vi.restoreAllMocks())

  it('adds and removes without duplicates', () => {
    renderFavorites()
    fireEvent.click(screen.getByRole('button', { name: 'toggle' }))
    expect(screen.getByLabelText('favorites')).toHaveTextContent('hn-amber')
    expect(JSON.parse(localStorage.getItem(FAVORITES_STORAGE_KEY)!)).toEqual(['hn-amber'])
    fireEvent.click(screen.getByRole('button', { name: 'toggle' }))
    expect(screen.getByLabelText('favorites')).toHaveTextContent('')
    expect(JSON.parse(localStorage.getItem(FAVORITES_STORAGE_KEY)!)).toEqual([])
  })

  it('restores valid data and drops duplicate or broken IDs', () => {
    expect(parseFavoriteIds('["a","a","b"]')).toEqual(['a', 'b'])
    expect(parseFavoriteIds('not-json')).toEqual([])
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(['hn-amber']))
    renderFavorites()
    expect(screen.getByLabelText('favorites')).toHaveTextContent('hn-amber')
  })

  it('drops IDs of cafes that no longer exist', async () => {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(['hn-amber', 'missing-cafe']))
    renderFavorites()
    await waitFor(() => expect(screen.getByLabelText('favorites')).toHaveTextContent('hn-amber'))
    await waitFor(() => expect(screen.getByLabelText('favorites')).not.toHaveTextContent('missing-cafe'))
    expect(JSON.parse(localStorage.getItem(FAVORITES_STORAGE_KEY)!)).toEqual(['hn-amber'])
  })

  it('works when localStorage is unavailable', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('blocked') })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('blocked') })
    renderFavorites()
    expect(() => fireEvent.click(screen.getByRole('button', { name: 'toggle' }))).not.toThrow()
    expect(screen.getByLabelText('favorites')).toHaveTextContent('hn-amber')
  })
})
