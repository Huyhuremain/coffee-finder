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

  it('thêm, xóa và không tạo bản ghi trùng', () => {
    renderFavorites()
    fireEvent.click(screen.getByRole('button', { name: 'toggle' }))
    expect(screen.getByLabelText('favorites')).toHaveTextContent('hn-amber')
    expect(JSON.parse(localStorage.getItem(FAVORITES_STORAGE_KEY)!)).toEqual(['hn-amber'])
    fireEvent.click(screen.getByRole('button', { name: 'toggle' }))
    expect(screen.getByLabelText('favorites')).toHaveTextContent('')
    expect(JSON.parse(localStorage.getItem(FAVORITES_STORAGE_KEY)!)).toEqual([])
  })

  it('khôi phục dữ liệu hợp lệ và bỏ ID trùng/hỏng', () => {
    expect(parseFavoriteIds('["a","a","b"]')).toEqual(['a', 'b'])
    expect(parseFavoriteIds('not-json')).toEqual([])
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(['hn-amber']))
    renderFavorites()
    expect(screen.getByLabelText('favorites')).toHaveTextContent('hn-amber')
  })

  it('loại ID không còn trong dữ liệu quán', async () => {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(['hn-amber', 'missing-cafe']))
    renderFavorites()
    await waitFor(() => expect(screen.getByLabelText('favorites')).toHaveTextContent('hn-amber'))
    await waitFor(() => expect(screen.getByLabelText('favorites')).not.toHaveTextContent('missing-cafe'))
    expect(JSON.parse(localStorage.getItem(FAVORITES_STORAGE_KEY)!)).toEqual(['hn-amber'])
  })

  it('không crash khi LocalStorage không khả dụng', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('blocked') })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('blocked') })
    renderFavorites()
    expect(() => fireEvent.click(screen.getByRole('button', { name: 'toggle' }))).not.toThrow()
    expect(screen.getByLabelText('favorites')).toHaveTextContent('hn-amber')
  })
})
