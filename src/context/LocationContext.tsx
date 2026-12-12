import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { cities, getCity, getCityName } from '../data/cities'
import type { Coordinates } from '../types/cafe'
import { useToast } from './ToastContext'

type LocationError = 'unsupported' | 'unavailable'

interface LocationContextValue {
  location: Coordinates
  /** Undefined while the visitor's own location is in use. */
  selectedCityId?: string
  isUsingCurrentLocation: boolean
  locating: boolean
  locationError?: LocationError
  requestLocation: () => Promise<boolean>
  selectCity: (id: string) => void
}

const LocationContext = createContext<LocationContextValue | undefined>(undefined)

/** Rejects with a LocationError code as the message. */
export function getBrowserLocation(geolocation: Geolocation | undefined): Promise<Coordinates> {
  return new Promise((resolve, reject) => {
    if (!geolocation) {
      reject(new Error('unsupported' satisfies LocationError))
      return
    }
    geolocation.getCurrentPosition(
      (position) => resolve({ latitude: position.coords.latitude, longitude: position.coords.longitude }),
      () => reject(new Error('unavailable' satisfies LocationError)),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 },
    )
  })
}

export function LocationProvider({ children }: { children: ReactNode }) {
  const [currentLocation, setCurrentLocation] = useState<Coordinates>()
  const [cityId, setCityId] = useState(cities[0].id)
  const [locating, setLocating] = useState(false)
  const [locationError, setLocationError] = useState<LocationError>()
  const { showToast } = useToast()
  const { t, i18n } = useTranslation()

  const selectCity = useCallback((id: string) => {
    setCityId(id)
    setCurrentLocation(undefined)
    setLocationError(undefined)
    showToast(t('location.switched', { city: getCityName(id, i18n.language) }))
  }, [showToast, t, i18n])

  const requestLocation = useCallback(async () => {
    setLocating(true)
    setLocationError(undefined)
    try {
      setCurrentLocation(await getBrowserLocation(navigator.geolocation))
      showToast(t('location.updated'), 'success')
      return true
    } catch (error) {
      const code: LocationError = error instanceof Error && error.message === 'unsupported' ? 'unsupported' : 'unavailable'
      setLocationError(code)
      showToast(t(`location.${code}`))
      return false
    } finally {
      setLocating(false)
    }
  }, [showToast, t])

  const value = useMemo<LocationContextValue>(() => ({
    location: currentLocation ?? getCity(cityId),
    selectedCityId: currentLocation ? undefined : cityId,
    isUsingCurrentLocation: currentLocation !== undefined,
    locating,
    locationError,
    requestLocation,
    selectCity,
  }), [currentLocation, cityId, locating, locationError, requestLocation, selectCity])
  return <LocationContext.Provider value={value}>{children}</LocationContext.Provider>
}

export function useLocation() {
  const context = useContext(LocationContext)
  if (!context) throw new Error('useLocation must be used within LocationProvider')
  return context
}
