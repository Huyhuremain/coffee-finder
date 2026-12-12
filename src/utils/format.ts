export type DistanceUnit = 'km' | 'mi'

const KM_PER_MILE = 1.609344
const METERS_PER_FOOT = 0.3048

export function toKilometers(value: number, unit: DistanceUnit): number {
  return unit === 'mi' ? value * KM_PER_MILE : value
}

/** Prefers the visitor's regional variant of the interface language, for example en-GB for en. */
export function getFormatLocale(language: string, browserLanguages: readonly string[] = navigator.languages): string {
  return browserLanguages.find((item) => item.split('-')[0] === language.split('-')[0]) ?? language
}

export function formatUnit(value: number, unit: 'kilometer' | 'meter' | 'mile' | 'foot', locale: string): string {
  return new Intl.NumberFormat(locale, { style: 'unit', unit, maximumFractionDigits: value < 100 ? 1 : 0 }).format(value)
}

export function formatDistance(km: number, unit: DistanceUnit, locale: string): string {
  if (unit === 'mi') {
    const miles = km / KM_PER_MILE
    return miles < 0.1 ? formatUnit(Math.round((km * 1000) / METERS_PER_FOOT), 'foot', locale) : formatUnit(miles, 'mile', locale)
  }
  return km < 1 ? formatUnit(Math.round(km * 1000), 'meter', locale) : formatUnit(km, 'kilometer', locale)
}

export function formatPriceRange(min: number, max: number, currency: string, locale: string): string {
  const whole = Number.isInteger(min) && Number.isInteger(max)
  const format = new Intl.NumberFormat(locale, { style: 'currency', currency, ...(whole ? { maximumFractionDigits: 0 } : {}) })
  return min === max ? format.format(min) : format.formatRange(min, max)
}

/** Formats a 24-hour HH:mm value the way the locale writes times. */
export function formatTime(value: string, locale: string): string {
  const [hour, minute] = value.split(':').map(Number)
  return new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }).format(Date.UTC(2000, 0, 1, hour, minute))
}
