export const amenities = ['wifi', 'power', 'airConditioning', 'parking', 'outdoor', 'quiet', 'petFriendly'] as const
export type Amenity = (typeof amenities)[number]

export interface Coordinates {
  latitude: number
  longitude: number
}

export interface TrendMetrics {
  views: number
  saves: number
  growthPercent: number
}

export interface Cafe {
  id: string
  name: string
  description: string
  /** ID of a city in src/data/cities.ts. */
  cityId: string
  district: string
  address: string
  latitude: number
  longitude: number
  rating: number
  reviewCount: number
  images: string[]
  /** 24-hour HH:mm in the time zone of the city. */
  openingHours: { open: string; close: string }
  /** Prices are in the currency of the city. */
  priceMin: number
  priceMax: number
  amenities: Amenity[]
  popularityScore: number
  trend7d: TrendMetrics
  trend30d: TrendMetrics
}

export interface CafeWithDistance extends Cafe {
  distance?: number
}

export type SortOption = 'nearest' | 'rating' | 'popular'

export interface CafeFilters {
  query: string
  /** A city ID or 'all'. */
  cityId: string
  /** Kilometers. */
  radius: number | 'all'
  minRating: 0 | 4 | 4.5
  openNow: boolean
  sortBy: SortOption
}

export const defaultFilters: CafeFilters = {
  query: '',
  cityId: 'all',
  radius: 'all',
  minRating: 0,
  openNow: false,
  sortBy: 'popular',
}
