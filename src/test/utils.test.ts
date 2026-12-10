import { describe, expect, it } from 'vitest'
import { mockCafes } from '../data/mockCafes'
import { haversineDistance } from '../utils/distance'
import { filterAndSortCafes } from '../utils/filterCafes'
import { getCafeTrendScore, getTrendScore, getWeightedRating } from '../utils/ranking'
import { normalizeText } from '../utils/text'
import { isCafeOpen } from '../utils/opening'
import { isFarFromDemoCities } from '../context/LocationContext'

describe('haversineDistance', () => {
  it('tính gần đúng khoảng cách Hà Nội - TP.HCM', () => {
    const distance = haversineDistance(
      { latitude: 21.0285, longitude: 105.8542 },
      { latitude: 10.7769, longitude: 106.7009 },
    )
    expect(distance).toBeGreaterThan(1100)
    expect(distance).toBeLessThan(1200)
  })

  it('trả về 0 cho hai tọa độ giống nhau', () => {
    expect(haversineDistance({ latitude: 16, longitude: 108 }, { latitude: 16, longitude: 108 })).toBeCloseTo(0)
  })
})

describe('tìm kiếm tiếng Việt', () => {
  it('không phân biệt dấu và chữ hoa thường', () => {
    expect(normalizeText('Đà Nẵng')).toBe('da nang')
    expect(normalizeText('  ĐÀ   NẴNG  ')).toBe('da nang')
    const results = filterAndSortCafes(mockCafes, { query: 'da nang', city: 'all', radius: 'all', minRating: 0, openNow: false, sortBy: 'popular' })
    expect(results).toHaveLength(9)
  })
})

describe('lọc và sắp xếp', () => {
  it('kết hợp thành phố, bán kính và đánh giá', () => {
    const results = filterAndSortCafes(
      mockCafes,
      { query: '', city: 'Hà Nội', radius: 5, minRating: 4.5, openNow: false, sortBy: 'nearest' },
      { latitude: 21.0285, longitude: 105.8542 },
    )
    expect(results.length).toBeGreaterThan(1)
    expect(results.every((cafe) => cafe.city === 'Hà Nội' && cafe.rating >= 4.5 && (cafe.distance ?? 99) <= 5)).toBe(true)
    expect(results[0].distance).toBeLessThanOrEqual(results[1].distance!)
  })

  it('trả về danh sách rỗng khi không có kết quả', () => {
    const results = filterAndSortCafes(mockCafes, { query: 'quan-khong-ton-tai', city: 'all', radius: 'all', minRating: 0, openNow: false, sortBy: 'popular' })
    expect(results).toEqual([])
  })
})

describe('ranking', () => {
  it('không để quán 5 sao với 2 review vượt quán uy tín 4.8 sao', () => {
    expect(getWeightedRating({ rating: 4.8, reviewCount: 2000 })).toBeGreaterThan(getWeightedRating({ rating: 5, reviewCount: 2 }))
  })

  it('xếp trend bằng dữ liệu cố định theo đúng kỳ', () => {
    const sorted = [...mockCafes].sort((a, b) => getCafeTrendScore(b, '7d') - getCafeTrendScore(a, '7d'))
    expect(getCafeTrendScore(sorted[0], '7d')).toBeGreaterThanOrEqual(getCafeTrendScore(sorted[1], '7d'))
    expect(getTrendScore({ views: 1000, saves: 50, growthPercent: 10 })).toBe(272)
  })
})

describe('giờ mở cửa', () => {
  it('dùng giờ Việt Nam và hỗ trợ khung giờ qua đêm', () => {
    const overnightCafe = { openingHours: { open: '20:00', close: '02:00' } }
    expect(isCafeOpen(overnightCafe, new Date('2026-10-26T18:00:00Z'))).toBe(true)
    expect(isCafeOpen(overnightCafe, new Date('2026-10-26T08:00:00Z'))).toBe(false)
  })
})

describe('khoảng cách tới khu vực demo', () => {
  it('không phụ thuộc bộ lọc quán và chỉ báo xa khi cách xa cả ba thành phố', () => {
    expect(isFarFromDemoCities({ latitude: 21.0285, longitude: 105.8542 })).toBe(false)
    expect(isFarFromDemoCities({ latitude: 35.6762, longitude: 139.6503 })).toBe(true)
  })
})
