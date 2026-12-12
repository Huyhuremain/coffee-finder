import { describe, expect, it } from 'vitest'
import { mockCafes } from '../data/mockCafes'
import { haversineDistance } from '../utils/distance'
import { filterAndSortCafes } from '../utils/filterCafes'
import { getCafeTrendScore, getTrendScore, getWeightedRating } from '../utils/ranking'
import { normalizeText } from '../utils/text'
import { isCafeOpen } from '../utils/opening'
import { isFarFromCities } from '../data/cities'
import { defaultFilters } from '../types/cafe'
import { formatDistance, formatPriceRange, formatTime, getFormatLocale } from '../utils/format'

describe('haversineDistance', () => {
  it('measures Hanoi to Ho Chi Minh City', () => {
    const distance = haversineDistance(
      { latitude: 21.0285, longitude: 105.8542 },
      { latitude: 10.7769, longitude: 106.7009 },
    )
    expect(distance).toBeGreaterThan(1100)
    expect(distance).toBeLessThan(1200)
  })

  it('returns 0 for the same point', () => {
    expect(haversineDistance({ latitude: 16, longitude: 108 }, { latitude: 16, longitude: 108 })).toBeCloseTo(0)
  })
})

describe('search', () => {
  it('ignores case and accents', () => {
    expect(normalizeText('Đà Nẵng')).toBe('da nang')
    expect(normalizeText('  ĐÀ   NẴNG  ')).toBe('da nang')
    for (const query of ['sao paulo', 'São Paulo', 'hanoi', 'ha noi']) {
      expect(filterAndSortCafes(mockCafes, { ...defaultFilters, query }), query).toHaveLength(3)
    }
  })

  it('keeps text in other scripts', () => {
    expect(normalizeText('東京 カフェ')).toBe('東京 カフェ')
    expect(normalizeText('서울')).toBe('서울')
    expect(normalizeText('مقهى')).toBe('مقهى')
  })
})

describe('filtering and sorting', () => {
  it('combines city, radius and rating', () => {
    const results = filterAndSortCafes(
      mockCafes,
      { ...defaultFilters, cityId: 'hanoi', radius: 5, minRating: 4.5, sortBy: 'nearest' },
      { latitude: 21.0285, longitude: 105.8542 },
    )
    expect(results.length).toBeGreaterThan(1)
    expect(results.every((cafe) => cafe.cityId === 'hanoi' && cafe.rating >= 4.5 && (cafe.distance ?? 99) <= 5)).toBe(true)
    expect(results[0].distance).toBeLessThanOrEqual(results[1].distance!)
  })

  it('returns an empty list when nothing matches', () => {
    const results = filterAndSortCafes(mockCafes, { ...defaultFilters, query: 'does-not-exist' })
    expect(results).toEqual([])
  })
})

describe('ranking', () => {
  it('ranks many good reviews above two perfect ones', () => {
    expect(getWeightedRating({ rating: 4.8, reviewCount: 2000 })).toBeGreaterThan(getWeightedRating({ rating: 5, reviewCount: 2 }))
  })

  it('scores trends for the requested period', () => {
    const sorted = [...mockCafes].sort((a, b) => getCafeTrendScore(b, '7d') - getCafeTrendScore(a, '7d'))
    expect(getCafeTrendScore(sorted[0], '7d')).toBeGreaterThanOrEqual(getCafeTrendScore(sorted[1], '7d'))
    expect(getTrendScore({ views: 1000, saves: 50, growthPercent: 10 })).toBe(272)
  })
})

describe('opening hours', () => {
  it('supports hours that pass midnight', () => {
    const overnightCafe = { cityId: 'hanoi', openingHours: { open: '20:00', close: '02:00' } }
    expect(isCafeOpen(overnightCafe, new Date('2026-10-26T18:00:00Z'))).toBe(true)
    expect(isCafeOpen(overnightCafe, new Date('2026-10-26T08:00:00Z'))).toBe(false)
  })
})

describe('distance from sample cities', () => {
  it('reports far only when every city is far', () => {
    expect(isFarFromCities({ latitude: 21.0285, longitude: 105.8542 })).toBe(false)
    expect(isFarFromCities({ latitude: 64.1466, longitude: -21.9426 })).toBe(true)
  })
})

describe('time zones', () => {
  it("uses each city's own local time, including daylight saving", () => {
    const daytime = { open: '08:00', close: '18:00' }
    // 12:30 UTC in July: 13:30 in London, 08:30 in New York, 21:30 in Tokyo.
    const now = new Date('2026-07-15T12:30:00Z')
    expect(isCafeOpen({ cityId: 'london', openingHours: daytime }, now)).toBe(true)
    expect(isCafeOpen({ cityId: 'new-york', openingHours: daytime }, now)).toBe(true)
    expect(isCafeOpen({ cityId: 'tokyo', openingHours: daytime }, now)).toBe(false)
    // In January, New York is an hour further behind.
    expect(isCafeOpen({ cityId: 'new-york', openingHours: daytime }, new Date('2026-01-15T12:30:00Z'))).toBe(false)
  })
})

describe('formatting', () => {
  // Intl may use narrow or non-breaking spaces depending on the platform.
  const plain = (value: string) => value.replace(/\s/g, ' ')

  it('formats distances in metric and imperial units', () => {
    expect(plain(formatDistance(0.226, 'km', 'en'))).toBe('226 m')
    expect(plain(formatDistance(2.54, 'km', 'vi'))).toBe('2,5 km')
    expect(plain(formatDistance(1.609344, 'mi', 'en'))).toBe('1 mi')
    expect(plain(formatDistance(0.0305, 'mi', 'en'))).toBe('100 ft')
  })

  it('formats prices in the currency of the city', () => {
    expect(formatPriceRange(4, 9, 'GBP', 'en-GB')).toMatch(/^£4.+9$/)
    expect(formatPriceRange(500, 1200, 'JPY', 'en')).toContain('1,200')
    expect(formatPriceRange(3.5, 3.5, 'USD', 'en-US')).toBe('$3.50')
  })

  it('formats times the way the locale writes them', () => {
    expect(plain(formatTime('20:30', 'en-US'))).toBe('8:30 PM')
    expect(formatTime('20:30', 'en-GB')).toBe('20:30')
  })

  it('prefers the regional variant of the interface language', () => {
    expect(getFormatLocale('en', ['fr-FR', 'en-GB'])).toBe('en-GB')
    expect(getFormatLocale('vi', ['en-US'])).toBe('vi')
  })
})
