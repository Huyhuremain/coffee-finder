import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import type { DistanceUnit } from '../utils/format'

export const DISTANCE_UNIT_STORAGE_KEY = 'coffee-finder:distance-unit'
const regionsUsingMiles = /-(US|GB|LR)$/i

export function readDistanceUnit(browserLanguage = navigator.language): DistanceUnit {
  try {
    const stored = localStorage.getItem(DISTANCE_UNIT_STORAGE_KEY)
    if (stored === 'km' || stored === 'mi') return stored
  } catch {
    // Fall through to the regional default.
  }
  return regionsUsingMiles.test(browserLanguage) ? 'mi' : 'km'
}

interface PreferencesContextValue {
  distanceUnit: DistanceUnit
  setDistanceUnit: (unit: DistanceUnit) => void
}

const PreferencesContext = createContext<PreferencesContextValue>({ distanceUnit: 'km', setDistanceUnit: () => {} })

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [distanceUnit, setUnit] = useState<DistanceUnit>(() => readDistanceUnit())
  const setDistanceUnit = useCallback((unit: DistanceUnit) => {
    setUnit(unit)
    try {
      localStorage.setItem(DISTANCE_UNIT_STORAGE_KEY, unit)
    } catch {
      // The choice still applies to this visit.
    }
  }, [])
  const value = useMemo(() => ({ distanceUnit, setDistanceUnit }), [distanceUnit, setDistanceUnit])
  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>
}

export function usePreferences() {
  return useContext(PreferencesContext)
}
