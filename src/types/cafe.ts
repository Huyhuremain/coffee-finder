export type City = 'Hà Nội' | 'TP. Hồ Chí Minh' | 'Đà Nẵng'

export type Amenity = 'Wi-Fi' | 'Ổ điện' | 'Máy lạnh' | 'Chỗ đỗ xe' | 'Ngoài trời' | 'Yên tĩnh' | 'Pet friendly'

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
  city: City
  district: string
  address: string
  latitude: number
  longitude: number
  rating: number
  reviewCount: number
  images: string[]
  openingHours: { open: string; close: string }
  priceRange: string
  amenities: Amenity[]
  popularityScore: number
  trend7d: TrendMetrics
  trend30d: TrendMetrics
}

export interface CafeWithDistance extends Cafe {
  distance?: number
}

export type SortOption = 'nearest' | 'rating' | 'popular'
export type RadiusOption = 1 | 3 | 5 | 10 | 'all'

export interface CafeFilters {
  query: string
  city: City | 'all'
  radius: RadiusOption
  minRating: 0 | 4 | 4.5
  openNow: boolean
  sortBy: SortOption
}

export const defaultFilters: CafeFilters = {
  query: '',
  city: 'all',
  radius: 'all',
  minRating: 0,
  openNow: false,
  sortBy: 'popular',
}
