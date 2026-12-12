import { StrictMode } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { CafeDataProvider } from '../context/CafeDataContext'
import { FavoritesProvider, useFavorites } from '../context/FavoritesContext'
import { ToastProvider, useToast } from '../context/ToastContext'

function TwoToasts() {
  const { showToast } = useToast()
  return <button onClick={() => { showToast('Một'); showToast('Hai') }}>show</button>
}

function Toggle() {
  const { toggleFavorite } = useFavorites()
  return <button onClick={() => toggleFavorite('hn-amber', 'Amber')}>toggle</button>
}

describe('toast', () => {
  afterEach(() => vi.restoreAllMocks())

  it('hai toast tạo cùng một mili giây được đóng độc lập', () => {
    vi.spyOn(Date, 'now').mockReturnValue(1)
    render(<ToastProvider><TwoToasts /></ToastProvider>)
    fireEvent.click(screen.getByRole('button', { name: 'show' }))
    fireEvent.click(screen.getAllByRole('button', { name: 'Đóng thông báo' })[0])
    expect(screen.queryByText('Một')).not.toBeInTheDocument()
    expect(screen.getByText('Hai')).toBeInTheDocument()
  })

  it('bật/tắt yêu thích chỉ hiện một toast trong StrictMode', () => {
    render(<StrictMode><ToastProvider><CafeDataProvider><FavoritesProvider><Toggle /></FavoritesProvider></CafeDataProvider></ToastProvider></StrictMode>)
    fireEvent.click(screen.getByRole('button', { name: 'toggle' }))
    expect(screen.getAllByText('Đã lưu Amber vào yêu thích')).toHaveLength(1)
    fireEvent.click(screen.getByRole('button', { name: 'toggle' }))
    expect(screen.getAllByText('Đã bỏ Amber khỏi yêu thích')).toHaveLength(1)
  })
})
