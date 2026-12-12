import { StrictMode } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { CafeDataProvider } from '../context/CafeDataContext'
import { FavoritesProvider, useFavorites } from '../context/FavoritesContext'
import { ToastProvider, useToast } from '../context/ToastContext'

function TwoToasts() {
  const { showToast } = useToast()
  return <button onClick={() => { showToast('First'); showToast('Second') }}>show</button>
}

function Toggle() {
  const { toggleFavorite } = useFavorites()
  return <button onClick={() => toggleFavorite('hn-amber', 'Amber')}>toggle</button>
}

describe('toast', () => {
  afterEach(() => vi.restoreAllMocks())

  it('closes toasts created in the same millisecond independently', () => {
    vi.spyOn(Date, 'now').mockReturnValue(1)
    render(<ToastProvider><TwoToasts /></ToastProvider>)
    fireEvent.click(screen.getByRole('button', { name: 'show' }))
    fireEvent.click(screen.getAllByRole('button', { name: 'Close notification' })[0])
    expect(screen.queryByText('First')).not.toBeInTheDocument()
    expect(screen.getByText('Second')).toBeInTheDocument()
  })

  it('shows one toast per favorite change in StrictMode', () => {
    render(<StrictMode><ToastProvider><CafeDataProvider><FavoritesProvider><Toggle /></FavoritesProvider></CafeDataProvider></ToastProvider></StrictMode>)
    fireEvent.click(screen.getByRole('button', { name: 'toggle' }))
    expect(screen.getAllByText('Amber added to favorites')).toHaveLength(1)
    fireEvent.click(screen.getByRole('button', { name: 'toggle' }))
    expect(screen.getAllByText('Amber removed from favorites')).toHaveLength(1)
  })
})
