import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import CafeDetailsPage from '../pages/CafeDetailsPage'
import { FavoritesProvider } from '../context/FavoritesContext'
import { LocationProvider, getBrowserLocation } from '../context/LocationContext'
import { ToastProvider } from '../context/ToastContext'
import { CafeDataProvider } from '../context/CafeDataContext'

describe('geolocation', () => {
  it('reports when location access is denied', async () => {
    const geolocation = {
      getCurrentPosition: vi.fn((_success: PositionCallback, error: PositionErrorCallback) => error({ code: 1, message: 'denied', PERMISSION_DENIED: 1, POSITION_UNAVAILABLE: 2, TIMEOUT: 3 })),
    } as unknown as Geolocation
    await expect(getBrowserLocation(geolocation)).rejects.toThrow('unavailable')
  })
})

describe('Cafe Details', () => {
  it('shows a not-found message for an unknown ID', async () => {
    render(
      <MemoryRouter initialEntries={['/cafes/does-not-exist']}>
        <ToastProvider><CafeDataProvider><LocationProvider><FavoritesProvider><Routes><Route path="/cafes/:id" element={<CafeDetailsPage />} /></Routes></FavoritesProvider></LocationProvider></CafeDataProvider></ToastProvider>
      </MemoryRouter>,
    )
    expect(await screen.findByText(/No cafe with this ID/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Back to Explore' })).toHaveAttribute('href', '/explore')
  })
})
