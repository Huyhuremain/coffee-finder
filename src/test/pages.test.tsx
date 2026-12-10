import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import CafeDetailsPage from '../pages/CafeDetailsPage'
import { FavoritesProvider } from '../context/FavoritesContext'
import { LocationProvider, getBrowserLocation } from '../context/LocationContext'
import { ToastProvider } from '../context/ToastContext'
import { CafeDataProvider } from '../context/CafeDataContext'

describe('geolocation', () => {
  it('trả lỗi rõ ràng khi GPS bị từ chối', async () => {
    const geolocation = {
      getCurrentPosition: vi.fn((_success: PositionCallback, error: PositionErrorCallback) => error({ code: 1, message: 'denied', PERMISSION_DENIED: 1, POSITION_UNAVAILABLE: 2, TIMEOUT: 3 })),
    } as unknown as Geolocation
    await expect(getBrowserLocation(geolocation)).rejects.toThrow('Không thể lấy vị trí')
  })
})

describe('Cafe Details', () => {
  it('hiển thị trạng thái không tìm thấy với ID không hợp lệ', async () => {
    render(
      <MemoryRouter initialEntries={['/cafes/khong-ton-tai']}>
        <ToastProvider><CafeDataProvider><LocationProvider><FavoritesProvider><Routes><Route path="/cafes/:id" element={<CafeDetailsPage />} /></Routes></FavoritesProvider></LocationProvider></CafeDataProvider></ToastProvider>
      </MemoryRouter>,
    )
    expect(await screen.findByText(/Không tìm thấy quán với ID này/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Quay lại khám phá' })).toHaveAttribute('href', '/explore')
  })
})
