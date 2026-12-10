import { mockCafes } from '../data/mockCafes'
import type { Cafe, CafeFilters, CafeWithDistance, Coordinates } from '../types/cafe'
import { filterAndSortCafes } from '../utils/filterCafes'
import { getCafeTrendScore, getWeightedRating } from '../utils/ranking'
import type { CafeRepository } from './CafeRepository'

export const CAFES_STORAGE_KEY = 'coffee-finder:cafes:v1'
const cities = new Set(['Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng'])
const amenities = new Set(['Wi-Fi', 'Ổ điện', 'Máy lạnh', 'Chỗ đỗ xe', 'Ngoài trời', 'Yên tĩnh', 'Pet friendly'])
const timePattern = /^([01]\d|2[0-3]):[0-5]\d$/

function isMetric(value: unknown): value is Cafe['trend7d'] {
  if (!value || typeof value !== 'object') return false
  const metric = value as Record<string, unknown>
  return ['views', 'saves', 'growthPercent'].every((key) => typeof metric[key] === 'number' && Number.isFinite(metric[key]) && Number(metric[key]) >= 0)
}

export function isValidCafe(value: unknown): value is Cafe {
  if (!value || typeof value !== 'object') return false
  const cafe = value as Record<string, unknown>
  const hours = cafe.openingHours as Record<string, unknown> | undefined
  return typeof cafe.id === 'string' && cafe.id.trim().length > 0
    && typeof cafe.name === 'string' && cafe.name.trim().length > 0
    && typeof cafe.description === 'string' && cafe.description.trim().length > 0
    && typeof cafe.city === 'string' && cities.has(cafe.city)
    && typeof cafe.district === 'string' && cafe.district.trim().length > 0
    && typeof cafe.address === 'string' && cafe.address.trim().length > 0
    && typeof cafe.latitude === 'number' && cafe.latitude >= -90 && cafe.latitude <= 90
    && typeof cafe.longitude === 'number' && cafe.longitude >= -180 && cafe.longitude <= 180
    && typeof cafe.rating === 'number' && cafe.rating >= 0 && cafe.rating <= 5
    && Number.isInteger(cafe.reviewCount) && Number(cafe.reviewCount) >= 0
    && Array.isArray(cafe.images) && cafe.images.length > 0 && cafe.images.every((image) => typeof image === 'string' && image.length > 0)
    && !!hours && typeof hours.open === 'string' && timePattern.test(hours.open) && typeof hours.close === 'string' && timePattern.test(hours.close)
    && typeof cafe.priceRange === 'string' && cafe.priceRange.trim().length > 0
    && Array.isArray(cafe.amenities) && cafe.amenities.every((item) => typeof item === 'string' && amenities.has(item))
    && typeof cafe.popularityScore === 'number' && cafe.popularityScore >= 0
    && isMetric(cafe.trend7d) && isMetric(cafe.trend30d)
}

function cloneCafes(cafes: Cafe[]): Cafe[] {
  return cafes.map((cafe) => ({
    ...cafe,
    images: [...cafe.images],
    amenities: [...cafe.amenities],
    openingHours: { ...cafe.openingHours },
    trend7d: { ...cafe.trend7d },
    trend30d: { ...cafe.trend30d },
  }))
}

function readStoredCafes(): Cafe[] {
  try {
    const raw = localStorage.getItem(CAFES_STORAGE_KEY)
    if (!raw) return cloneCafes(mockCafes)
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed) || !parsed.every(isValidCafe)) return cloneCafes(mockCafes)
    const unique = new Map(parsed.map((cafe) => [cafe.id, cafe]))
    return cloneCafes([...unique.values()])
  } catch {
    return cloneCafes(mockCafes)
  }
}

function writeStoredCafes(cafes: Cafe[]): void {
  if (!cafes.every(isValidCafe)) throw new Error('Dữ liệu quán không hợp lệ.')
  localStorage.setItem(CAFES_STORAGE_KEY, JSON.stringify(cafes))
}

export class MockCafeRepository implements CafeRepository {
  async getCafes(): Promise<Cafe[]> {
    return readStoredCafes()
  }

  async getCafeById(id: string): Promise<Cafe | undefined> {
    return readStoredCafes().find((cafe) => cafe.id === id)
  }

  async searchCafes(filters: CafeFilters, location?: Coordinates): Promise<CafeWithDistance[]> {
    return filterAndSortCafes(readStoredCafes(), filters, location)
  }

  async getNearbyCafes(location: Coordinates, limit = 6): Promise<CafeWithDistance[]> {
    return filterAndSortCafes(
      readStoredCafes(),
      { query: '', city: 'all', radius: 'all', minRating: 0, openNow: false, sortBy: 'nearest' },
      location,
    ).slice(0, limit)
  }

  async getTopRatedCafes(limit = 6): Promise<Cafe[]> {
    return readStoredCafes().sort((a, b) => getWeightedRating(b) - getWeightedRating(a)).slice(0, limit)
  }

  async getTrendingCafes(period: '7d' | '30d', limit = 6): Promise<Cafe[]> {
    return readStoredCafes()
      .sort((a, b) => getCafeTrendScore(b, period) - getCafeTrendScore(a, period))
      .slice(0, limit)
  }

  async createCafe(cafe: Cafe): Promise<void> {
    const cafes = readStoredCafes()
    if (cafes.some((item) => item.id === cafe.id)) throw new Error('ID quán đã tồn tại.')
    writeStoredCafes([...cafes, cafe])
  }

  async updateCafe(cafe: Cafe): Promise<void> {
    const cafes = readStoredCafes()
    if (!cafes.some((item) => item.id === cafe.id)) throw new Error('Không tìm thấy quán cần sửa.')
    writeStoredCafes(cafes.map((item) => item.id === cafe.id ? cafe : item))
  }

  async deleteCafe(id: string): Promise<void> {
    const cafes = readStoredCafes()
    writeStoredCafes(cafes.filter((cafe) => cafe.id !== id))
  }

  async resetCafes(): Promise<Cafe[]> {
    const cafes = cloneCafes(mockCafes)
    writeStoredCafes(cafes)
    return cafes
  }
}

export const cafeRepository: CafeRepository = new MockCafeRepository()
