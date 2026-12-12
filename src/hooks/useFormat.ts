import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { usePreferences } from '../context/PreferencesContext'
import { getCity, getCityName } from '../data/cities'
import type { Cafe } from '../types/cafe'
import { formatDistance, formatPriceRange, formatTime, formatUnit, getFormatLocale } from '../utils/format'

/** Formatting helpers for the current language and distance unit. */
export function useFormat() {
  const { t, i18n } = useTranslation()
  const { distanceUnit } = usePreferences()
  const language = i18n.language
  return useMemo(() => {
    const locale = getFormatLocale(language)
    return {
      number: (value: number) => value.toLocaleString(locale),
      rating: (value: number) => value.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
      distance: (km?: number) => km === undefined ? t('common.unknownDistance') : formatDistance(km, distanceUnit, locale),
      radius: (value: number) => formatUnit(value, distanceUnit === 'mi' ? 'mile' : 'kilometer', locale),
      hours: (cafe: Pick<Cafe, 'openingHours'>) => `${formatTime(cafe.openingHours.open, locale)} – ${formatTime(cafe.openingHours.close, locale)}`,
      price: (cafe: Pick<Cafe, 'cityId' | 'priceMin' | 'priceMax'>) => formatPriceRange(cafe.priceMin, cafe.priceMax, getCity(cafe.cityId).currency, locale),
      city: (id: string) => getCityName(id, language),
    }
  }, [t, language, distanceUnit])
}
