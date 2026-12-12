import type { Cafe, CafeFilters, CafeWithDistance, Coordinates } from '../types/cafe'
import { getCitySearchText } from '../data/cities'
import { haversineDistance } from './distance'
import { isCafeOpen } from './opening'
import { getWeightedRating } from './ranking'
import { normalizeText } from './text'

export function filterAndSortCafes(
  cafes: Cafe[],
  filters: CafeFilters,
  location?: Coordinates,
  now = new Date(),
): CafeWithDistance[] {
  const query = normalizeText(filters.query)

  return cafes
    .map((cafe): CafeWithDistance => ({
      ...cafe,
      distance: location
        ? haversineDistance(location, { latitude: cafe.latitude, longitude: cafe.longitude })
        : undefined,
    }))
    .filter((cafe) => {
      const searchable = normalizeText(`${cafe.name} ${cafe.district} ${getCitySearchText(cafe.cityId)} ${cafe.address}`)
      return (
        (!query || searchable.includes(query)) &&
        (filters.cityId === 'all' || cafe.cityId === filters.cityId) &&
        cafe.rating >= filters.minRating &&
        (!filters.openNow || isCafeOpen(cafe, now)) &&
        (filters.radius === 'all' || (cafe.distance !== undefined && cafe.distance <= filters.radius))
      )
    })
    .sort((a, b) => {
      if (filters.sortBy === 'nearest') {
        return (a.distance ?? Number.POSITIVE_INFINITY) - (b.distance ?? Number.POSITIVE_INFINITY)
      }
      if (filters.sortBy === 'rating') {
        return getWeightedRating(b) - getWeightedRating(a)
      }
      return b.popularityScore - a.popularityScore
    })
}
