import { getCity } from '../data/cities'
import type { Cafe } from '../types/cafe'

export function isCafeOpen(cafe: Pick<Cafe, 'openingHours' | 'cityId'>, date = new Date()): boolean {
  const timeParts = new Intl.DateTimeFormat('en-GB', {
    timeZone: getCity(cafe.cityId).timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)
  const currentHour = Number(timeParts.find((part) => part.type === 'hour')?.value)
  const currentMinute = Number(timeParts.find((part) => part.type === 'minute')?.value)
  const [openHour, openMinute] = cafe.openingHours.open.split(':').map(Number)
  const [closeHour, closeMinute] = cafe.openingHours.close.split(':').map(Number)

  if ([currentHour, currentMinute, openHour, openMinute, closeHour, closeMinute].some(Number.isNaN)) return false

  const current = currentHour * 60 + currentMinute
  const opensAt = openHour * 60 + openMinute
  const closesAt = closeHour * 60 + closeMinute
  if (closesAt <= opensAt) return current >= opensAt || current < closesAt
  return current >= opensAt && current < closesAt
}
