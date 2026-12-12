import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { useCafeData } from './CafeDataContext'
import { useToast } from './ToastContext'

export const FAVORITES_STORAGE_KEY = 'coffee-finder:favorites'

export function parseFavoriteIds(value: string | null, validIds?: Set<string>): string[] {
  if (!value) return []
  try {
    const parsed: unknown = JSON.parse(value)
    if (!Array.isArray(parsed)) return []
    const ids = parsed.filter((id): id is string => typeof id === 'string')
    return [...new Set(validIds ? ids.filter((id) => validIds.has(id)) : ids)]
  } catch {
    return []
  }
}

export function readFavoriteIds(validIds?: Set<string>): string[] {
  try {
    return parseFavoriteIds(localStorage.getItem(FAVORITES_STORAGE_KEY), validIds)
  } catch {
    return []
  }
}

export function writeFavoriteIds(ids: string[]): boolean {
  try {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(ids))
    return true
  } catch {
    return false
  }
}

interface FavoritesContextValue {
  favoriteIds: string[]
  isFavorite: (id: string) => boolean
  toggleFavorite: (id: string, name: string) => void
  clearFavorites: () => void
}

const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined)

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favoriteIds, setFavoriteIds] = useState<string[]>(readFavoriteIds)
  const { showToast } = useToast()
  const { t } = useTranslation()
  const { cafes, loading } = useCafeData()

  useEffect(() => {
    if (loading) return
    const validIds = new Set(cafes.map((cafe) => cafe.id))
    const timer = window.setTimeout(() => setFavoriteIds((current) => {
      const next = current.filter((id) => validIds.has(id))
      if (next.length === current.length) return current
      writeFavoriteIds(next)
      return next
    }), 0)
    return () => window.clearTimeout(timer)
  }, [cafes, loading])

  const toggleFavorite = useCallback((id: string, name: string) => {
    const exists = favoriteIds.includes(id)
    const next = exists ? favoriteIds.filter((item) => item !== id) : [...favoriteIds, id]
    const persisted = writeFavoriteIds(next)
    setFavoriteIds(next)
    showToast(persisted ? t(exists ? 'favorites.removed' : 'favorites.added', { name }) : t('favorites.notPersisted'), persisted ? 'success' : 'info')
  }, [favoriteIds, showToast, t])

  const clearFavorites = useCallback(() => {
    localStorage.removeItem(FAVORITES_STORAGE_KEY)
    setFavoriteIds([])
  }, [])

  const value = useMemo(() => ({
    favoriteIds,
    isFavorite: (id: string) => favoriteIds.includes(id),
    toggleFavorite,
    clearFavorites,
  }), [favoriteIds, toggleFavorite, clearFavorites])

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (!context) throw new Error('useFavorites must be used within FavoritesProvider')
  return context
}
