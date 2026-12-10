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
  it('CRUD và reset qua LocalStorage mà không sửa seed', async () => {
    const repository = new MockCafeRepository()
    const originalCount = mockCafes.length
    const cafe = { ...mockCafes[0], id: 'test-cafe', name: 'Quán kiểm thử' }
    await repository.createCafe(cafe)
    expect((await repository.getCafeById(cafe.id))?.name).toBe('Quán kiểm thử')
    await repository.updateCafe({ ...cafe, name: 'Quán đã sửa' })
    expect((await repository.getCafeById(cafe.id))?.name).toBe('Quán đã sửa')
    await repository.deleteCafe(cafe.id)
    expect(await repository.getCafeById(cafe.id)).toBeUndefined()
    await repository.resetCafes()
    expect(await repository.getCafes()).toHaveLength(originalCount)
    expect(mockCafes).toHaveLength(originalCount)
  })

  it('fallback dữ liệu hỏng và báo lỗi khi ghi thất bại', async () => {
    localStorage.setItem(CAFES_STORAGE_KEY, '{bad json')
    const repository = new MockCafeRepository()
    expect(await repository.getCafes()).toHaveLength(mockCafes.length)
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('blocked') })
    await expect(repository.createCafe({ ...mockCafes[0], id: 'write-fails' })).rejects.toThrow('blocked')
  })
})

describe('Cafe form validation', () => {
  it('chặn dữ liệu không hợp lệ và chấp nhận dữ liệu dễ hiểu', () => {
    const valid: CafeFormValues = { name: 'Quán mới', description: 'Không gian dễ chịu', city: 'Hà Nội', district: 'Ba Đình', address: '1 Phố Mới', latitude: '21.03', longitude: '105.85', rating: '4.5', reviewCount: '10', image: 'https://example.com/cafe.jpg', open: '07:00', close: '22:00', priceRange: '40.000–80.000đ', amenities: ['Wi-Fi'] }
    expect(validateCafeForm(valid)).toEqual({})
    expect(validateCafeForm({ ...valid, name: '', latitude: '999', image: 'not-url' })).toMatchObject({ name: expect.any(String), latitude: expect.any(String), image: expect.any(String) })
  })
})

function DataConsumer() {
  const { cafes, deleteCafe } = useCafeData(); const { favoriteIds } = useFavorites()
  return <><output aria-label="cafe-count">{cafes.length}</output><output aria-label="favorite-list">{favoriteIds.join(',')}</output><button onClick={() => deleteCafe('hn-amber')}>delete</button></>
}

describe('đồng bộ CafeData và Favorites', () => {
  it('xóa quán cập nhật state và loại favorite trong cùng tab', async () => {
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

describe('Website Editor và config', () => {
  it('fallback cấu hình hỏng', () => {
    localStorage.setItem(WEBSITE_CONFIG_STORAGE_KEY, JSON.stringify({ theme: 'unknown' }))
    expect(readWebsiteConfig()).toEqual(defaultWebsiteConfig)
  })

  it('draft không ảnh hưởng config; Save áp dụng theme và Cancel hoàn tác', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    render(<ToastProvider><WebsiteConfigProvider><AdminEditorPage /><ConfigConsumer /></WebsiteConfigProvider></ToastProvider>)
    const name = screen.getByLabelText('Tên website')
    fireEvent.change(name, { target: { value: 'Coffee Demo' } })
    expect(screen.getByLabelText('site-name')).toHaveTextContent('Coffee Finder')
    fireEvent.click(screen.getByRole('button', { name: 'Rừng xanh' }))
    fireEvent.click(screen.getByRole('button', { name: 'Lưu' }))
    await waitFor(() => expect(screen.getByLabelText('site-name')).toHaveTextContent('Coffee Demo'))
    await waitFor(() => expect(document.documentElement.dataset.theme).toBe('forest'))
    fireEvent.change(screen.getByLabelText('Tên website'), { target: { value: 'Không lưu' } })
    fireEvent.click(screen.getByRole('button', { name: 'Hủy thay đổi' }))
    expect(screen.getByLabelText('Tên website')).toHaveValue('Coffee Demo')
  })

  it('ghi thất bại giữ nguyên config đã lưu', () => {
    render(<ToastProvider><WebsiteConfigProvider><AdminEditorPage /><ConfigConsumer /></WebsiteConfigProvider></ToastProvider>)
    fireEvent.change(screen.getByLabelText('Tên website'), { target: { value: 'Không được lưu' } })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('blocked') })
    fireEvent.click(screen.getByRole('button', { name: 'Lưu' }))
    expect(screen.getByLabelText('site-name')).toHaveTextContent('Coffee Finder')
  })
})
