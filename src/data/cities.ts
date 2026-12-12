import type { Coordinates } from '../types/cafe'
import { haversineDistance } from '../utils/distance'

export interface City extends Coordinates {
  id: string
  name: string
  /** Names in other languages, only where they differ from `name`. */
  localNames?: Record<string, string>
  /** IANA time zone, used for opening hours. */
  timeZone: string
  /** ISO 4217 code, used for prices. */
  currency: string
}

/** The first city is the default location. */
export const cities: City[] = [
  { id: 'london', name: 'London', latitude: 51.5074, longitude: -0.1278, timeZone: 'Europe/London', currency: 'GBP' },
  { id: 'new-york', name: 'New York', latitude: 40.7128, longitude: -74.006, timeZone: 'America/New_York', currency: 'USD' },
  { id: 'tokyo', name: 'Tokyo', latitude: 35.6762, longitude: 139.6503, timeZone: 'Asia/Tokyo', currency: 'JPY' },
  { id: 'paris', name: 'Paris', latitude: 48.8566, longitude: 2.3522, timeZone: 'Europe/Paris', currency: 'EUR' },
  { id: 'sao-paulo', name: 'São Paulo', latitude: -23.5505, longitude: -46.6333, timeZone: 'America/Sao_Paulo', currency: 'BRL' },
  { id: 'hanoi', name: 'Hanoi', localNames: { vi: 'Hà Nội' }, latitude: 21.0285, longitude: 105.8542, timeZone: 'Asia/Ho_Chi_Minh', currency: 'VND' },
  { id: 'cairo', name: 'Cairo', latitude: 30.0444, longitude: 31.2357, timeZone: 'Africa/Cairo', currency: 'EGP' },
  { id: 'nairobi', name: 'Nairobi', latitude: -1.2864, longitude: 36.8172, timeZone: 'Africa/Nairobi', currency: 'KES' },
  { id: 'sydney', name: 'Sydney', latitude: -33.8688, longitude: 151.2093, timeZone: 'Australia/Sydney', currency: 'AUD' },
]

const citiesById = new Map(cities.map((city) => [city.id, city]))

export function isCityId(id: string): boolean {
  return citiesById.has(id)
}

export function getCity(id: string): City {
  const city = citiesById.get(id)
  if (!city) throw new Error(`Unknown city: ${id}`)
  return city
}

export function getCityName(id: string, language: string): string {
  const city = getCity(id)
  return city.localNames?.[language] ?? city.name
}

/** All names of a city, so search works whichever language is active. */
export function getCitySearchText(id: string): string {
  const city = getCity(id)
  return [city.name, ...Object.values(city.localNames ?? {})].join(' ')
}

export function isFarFromCities(location: Coordinates, maxDistanceKm = 50): boolean {
  return cities.every((city) => haversineDistance(location, city) > maxDistanceKm)
}
