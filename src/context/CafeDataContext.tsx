import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { cafeRepository } from '../services/MockCafeRepository'
import type { Cafe, CafeFilters, CafeWithDistance, Coordinates } from '../types/cafe'
import { filterAndSortCafes } from '../utils/filterCafes'
import { getCafeTrendScore, getWeightedRating } from '../utils/ranking'

interface CafeDataContextValue {
  cafes: Cafe[]
  loading: boolean
  getCafeById: (id: string) => Cafe | undefined
  searchCafes: (filters: CafeFilters, location?: Coordinates) => CafeWithDistance[]
  getNearbyCafes: (location: Coordinates, limit?: number) => CafeWithDistance[]
  getTopRatedCafes: (limit?: number) => Cafe[]
  getTrendingCafes: (period: '7d' | '30d', limit?: number) => Cafe[]
  createCafe: (cafe: Cafe) => Promise<void>
  updateCafe: (cafe: Cafe) => Promise<void>
  deleteCafe: (id: string) => Promise<void>
  resetCafes: () => Promise<void>
}

const CafeDataContext = createContext<CafeDataContextValue | undefined>(undefined)

export function CafeDataProvider({ children }: { children: ReactNode }) {
  const [cafes, setCafes] = useState<Cafe[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    cafeRepository.getCafes().then((data) => { if (active) setCafes(data) }).finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  const createCafe = useCallback(async (cafe: Cafe) => {
    await cafeRepository.createCafe(cafe)
    setCafes((current) => [...current, cafe])
  }, [])
  const updateCafe = useCallback(async (cafe: Cafe) => {
    await cafeRepository.updateCafe(cafe)
    setCafes((current) => current.map((item) => item.id === cafe.id ? cafe : item))
  }, [])
  const deleteCafe = useCallback(async (id: string) => {
    await cafeRepository.deleteCafe(id)
    setCafes((current) => current.filter((cafe) => cafe.id !== id))
  }, [])
  const resetCafes = useCallback(async () => {
    const defaults = await cafeRepository.resetCafes()
    setCafes(defaults)
  }, [])

  const value = useMemo<CafeDataContextValue>(() => ({
    cafes,
    loading,
    getCafeById: (id) => cafes.find((cafe) => cafe.id === id),
    searchCafes: (filters, location) => filterAndSortCafes(cafes, filters, location),
    getNearbyCafes: (location, limit = 6) => filterAndSortCafes(cafes, { query: '', city: 'all', radius: 'all', minRating: 0, openNow: false, sortBy: 'nearest' }, location).slice(0, limit),
    getTopRatedCafes: (limit = 6) => [...cafes].sort((a, b) => getWeightedRating(b) - getWeightedRating(a)).slice(0, limit),
    getTrendingCafes: (period, limit = 6) => [...cafes].sort((a, b) => getCafeTrendScore(b, period) - getCafeTrendScore(a, period)).slice(0, limit),
    createCafe,
    updateCafe,
    deleteCafe,
    resetCafes,
  }), [cafes, loading, createCafe, updateCafe, deleteCafe, resetCafes])

  return <CafeDataContext.Provider value={value}>{children}</CafeDataContext.Provider>
}

export function useCafeData() {
  const context = useContext(CafeDataContext)
  if (!context) throw new Error('useCafeData must be used within CafeDataProvider')
  return context
}
