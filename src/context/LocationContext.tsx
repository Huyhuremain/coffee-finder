import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import type { City, Coordinates } from '../types/cafe'
import { haversineDistance } from '../utils/distance'
import { useToast } from './ToastContext'

export const demoCityCoordinates: Record<City, Coordinates> = {
  'Hà Nội': { latitude: 21.0285, longitude: 105.8542 },
  'TP. Hồ Chí Minh': { latitude: 10.7769, longitude: 106.7009 },
  'Đà Nẵng': { latitude: 16.0544, longitude: 108.2022 },
}

export function isFarFromDemoCities(location: Coordinates, maxDistanceKm = 50): boolean {
  return Object.values(demoCityCoordinates).every((city) => haversineDistance(location, city) > maxDistanceKm)
}

interface LocationContextValue {
  location?: Coordinates
  selectedCity: City
  locationLabel: string
  isUsingCurrentLocation: boolean
  locating: boolean
  locationError?: string
  requestLocation: () => Promise<boolean>
  selectDemoCity: (city: City) => void
}

const LocationContext = createContext<LocationContextValue | undefined>(undefined)

export function getBrowserLocation(geolocation: Geolocation | undefined): Promise<Coordinates> {
  return new Promise((resolve, reject) => {
    if (!geolocation) {
      reject(new Error('Trình duyệt này không hỗ trợ định vị.'))
      return
    }
    geolocation.getCurrentPosition(
      (position) => resolve({ latitude: position.coords.latitude, longitude: position.coords.longitude }),
      () => reject(new Error('Không thể lấy vị trí. Hãy cấp quyền GPS hoặc chọn khu vực demo.')),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 },
    )
  })
}

export function LocationProvider({ children }: { children: ReactNode }) {
  const [location, setLocation] = useState<Coordinates>(demoCityCoordinates['Hà Nội'])
  const [selectedCity, setSelectedCity] = useState<City>('Hà Nội')
  const [locationLabel, setLocationLabel] = useState('Trung tâm Hà Nội (demo)')
  const [isUsingCurrentLocation, setIsUsingCurrentLocation] = useState(false)
  const [locating, setLocating] = useState(false)
  const [locationError, setLocationError] = useState<string>()
  const { showToast } = useToast()

  const selectDemoCity = useCallback((city: City) => {
    setSelectedCity(city)
    setLocation(demoCityCoordinates[city])
    setLocationLabel(`${city} (demo)`)
    setIsUsingCurrentLocation(false)
    setLocationError(undefined)
    showToast(`Đã chuyển khu vực sang ${city}`)
  }, [showToast])

  const requestLocation = useCallback(async () => {
    setLocating(true)
    setLocationError(undefined)
    try {
      const coordinates = await getBrowserLocation(navigator.geolocation)
      setLocation(coordinates)
      setLocationLabel('Vị trí hiện tại của bạn')
      setIsUsingCurrentLocation(true)
      showToast('Đã cập nhật vị trí. Tọa độ chỉ được xử lý trong trình duyệt.', 'success')
      return true
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Không thể lấy vị trí.'
      setLocationError(message)
      showToast(message)
      return false
    } finally {
      setLocating(false)
    }
  }, [showToast])

  const value = useMemo(() => ({ location, selectedCity, locationLabel, isUsingCurrentLocation, locating, locationError, requestLocation, selectDemoCity }), [location, selectedCity, locationLabel, isUsingCurrentLocation, locating, locationError, requestLocation, selectDemoCity])
  return <LocationContext.Provider value={value}>{children}</LocationContext.Provider>
}

export function useLocation() {
  const context = useContext(LocationContext)
  if (!context) throw new Error('useLocation must be used within LocationProvider')
  return context
}
