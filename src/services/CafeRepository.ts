import type { Cafe, CafeFilters, CafeWithDistance, Coordinates } from '../types/cafe'

export interface CafeRepository {
  getCafes(): Promise<Cafe[]>
  getCafeById(id: string): Promise<Cafe | undefined>
  searchCafes(filters: CafeFilters, location?: Coordinates): Promise<CafeWithDistance[]>
  getNearbyCafes(location: Coordinates, limit?: number): Promise<CafeWithDistance[]>
  getTopRatedCafes(limit?: number): Promise<Cafe[]>
  getTrendingCafes(period: '7d' | '30d', limit?: number): Promise<Cafe[]>
  createCafe(cafe: Cafe): Promise<void>
  updateCafe(cafe: Cafe): Promise<void>
  deleteCafe(id: string): Promise<void>
  resetCafes(): Promise<Cafe[]>
}
