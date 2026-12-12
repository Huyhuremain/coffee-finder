import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { fallbackImage } from '../CafeCard'
import CoffeeMap from '../CoffeeMap'
import { cities, getCity } from '../../data/cities'
import { useFormat } from '../../hooks/useFormat'
import { amenities, type Amenity, type Cafe, type Coordinates } from '../../types/cafe'
import { normalizeText } from '../../utils/text'

const sampleImage = 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=82'

export interface CafeFormValues {
  name: string; description: string; cityId: string; district: string; address: string
  latitude: string; longitude: string; rating: string; reviewCount: string; image: string
  open: string; close: string; priceMin: string; priceMax: string; amenities: Amenity[]
}

type CafeFormErrors = Partial<Record<Exclude<keyof CafeFormValues, 'cityId' | 'amenities'>, true>>

export function validateCafeForm(values: CafeFormValues): CafeFormErrors {
  const errors: CafeFormErrors = {}
  const isNumber = (value: string) => value.trim() !== '' && Number.isFinite(Number(value))
  const isBetween = (value: string, min: number, max: number) => isNumber(value) && Number(value) >= min && Number(value) <= max
  const isTime = (value: string) => /^([01]\d|2[0-3]):[0-5]\d$/.test(value)
  if (!values.name.trim()) errors.name = true
  if (!values.description.trim()) errors.description = true
  if (!values.district.trim()) errors.district = true
  if (!values.address.trim()) errors.address = true
  if (!isBetween(values.latitude, -90, 90)) errors.latitude = true
  if (!isBetween(values.longitude, -180, 180)) errors.longitude = true
  if (!isBetween(values.rating, 0, 5)) errors.rating = true
  if (!isBetween(values.reviewCount, 0, Number.MAX_SAFE_INTEGER) || !Number.isInteger(Number(values.reviewCount))) errors.reviewCount = true
  if (!isTime(values.open)) errors.open = true
  if (!isTime(values.close)) errors.close = true
  if (!isBetween(values.priceMin, 0, Number.MAX_SAFE_INTEGER)) errors.priceMin = true
  if (!isBetween(values.priceMax, Number(values.priceMin) || 0, Number.MAX_SAFE_INTEGER)) errors.priceMax = true
  try { if (!['http:', 'https:'].includes(new URL(values.image).protocol)) errors.image = true } catch { errors.image = true }
  return errors
}

function initialValues(cafe?: Cafe): CafeFormValues {
  if (cafe) return { name: cafe.name, description: cafe.description, cityId: cafe.cityId, district: cafe.district, address: cafe.address, latitude: String(cafe.latitude), longitude: String(cafe.longitude), rating: String(cafe.rating), reviewCount: String(cafe.reviewCount), image: cafe.images[0] ?? sampleImage, open: cafe.openingHours.open, close: cafe.openingHours.close, priceMin: String(cafe.priceMin), priceMax: String(cafe.priceMax), amenities: [...cafe.amenities] }
  const city = cities[0]
  return { name: '', description: '', cityId: city.id, district: '', address: '', latitude: String(city.latitude), longitude: String(city.longitude), rating: '0', reviewCount: '0', image: sampleImage, open: '08:00', close: '18:00', priceMin: '', priceMax: '', amenities: ['wifi'] }
}

export default function CafeForm({ cafe, existingIds, saving, onSubmit, onCancel }: { cafe?: Cafe; existingIds: string[]; saving: boolean; onSubmit: (cafe: Cafe) => Promise<void>; onCancel: () => void }) {
  const { t } = useTranslation()
  const format = useFormat()
  const [values, setValues] = useState<CafeFormValues>(() => initialValues(cafe))
  const [errors, setErrors] = useState<CafeFormErrors>({})
  const location = useMemo<Coordinates>(() => ({ latitude: Number(values.latitude) || 0, longitude: Number(values.longitude) || 0 }), [values.latitude, values.longitude])
  const update = <K extends keyof CafeFormValues>(key: K, value: CafeFormValues[K]) => { setValues((current) => ({ ...current, [key]: value })); setErrors((current) => ({ ...current, [key]: undefined })) }
  const chooseCity = (cityId: string) => { const { latitude, longitude } = getCity(cityId); setValues((current) => ({ ...current, cityId, latitude: String(latitude), longitude: String(longitude) })) }
  const toggleAmenity = (amenity: Amenity) => update('amenities', values.amenities.includes(amenity) ? values.amenities.filter((item) => item !== amenity) : [...values.amenities, amenity])

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    const nextErrors = validateCafeForm(values)
    if (Object.keys(nextErrors).length) { setErrors(nextErrors); return }
    const base = normalizeText(values.name).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'cafe'
    let id = cafe?.id ?? base; let suffix = 2
    while (!cafe && existingIds.includes(id)) { id = `${base}-${suffix++}` }
    await onSubmit({ id, name: values.name.trim(), description: values.description.trim(), cityId: values.cityId, district: values.district.trim(), address: values.address.trim(), latitude: Number(values.latitude), longitude: Number(values.longitude), rating: Number(values.rating), reviewCount: Number(values.reviewCount), images: [values.image], openingHours: { open: values.open, close: values.close }, priceMin: Number(values.priceMin), priceMax: Number(values.priceMax), amenities: values.amenities, popularityScore: cafe?.popularityScore ?? 0, trend7d: cafe?.trend7d ?? { views: 0, saves: 0, growthPercent: 0 }, trend30d: cafe?.trend30d ?? { views: 0, saves: 0, growthPercent: 0 } })
  }

  const field = (key: keyof CafeFormErrors, type = 'text', props: React.InputHTMLAttributes<HTMLInputElement> = {}) => <label className="block text-sm font-bold">{t(`admin.form.fields.${key}`, { currency: getCity(values.cityId).currency })}<input aria-invalid={Boolean(errors[key])} type={type} value={values[key]} onChange={(event) => update(key, event.target.value as never)} className={`focus-ring mt-2 h-11 w-full rounded-xl border bg-white px-3 font-normal ${errors[key] ? 'border-red-500' : 'border-coffee-200'}`} {...props} />{errors[key] && <span className="mt-1 block text-xs font-medium text-red-600">{t(`admin.form.errors.${key}`)}</span>}</label>

  return <form onSubmit={submit} className="space-y-6">
    <section className="card-surface p-5 sm:p-6"><h2 className="font-display text-2xl font-bold">{t('admin.form.basics')}</h2><div className="mt-5 grid gap-5 sm:grid-cols-2">{field('name')}<label className="block text-sm font-bold">{t('admin.form.fields.cityId')}<select value={values.cityId} onChange={(event) => chooseCity(event.target.value)} className="focus-ring mt-2 h-11 w-full rounded-xl border border-coffee-200 bg-white px-3 font-normal">{cities.map(({ id }) => <option key={id} value={id}>{format.city(id)}</option>)}</select></label>{field('district')}{field('address')}<label className="block text-sm font-bold sm:col-span-2">{t('admin.form.fields.description')}<textarea aria-invalid={Boolean(errors.description)} value={values.description} onChange={(event) => update('description', event.target.value)} rows={4} className={`focus-ring mt-2 w-full rounded-xl border bg-white p-3 font-normal ${errors.description ? 'border-red-500' : 'border-coffee-200'}`} />{errors.description && <span className="mt-1 block text-xs text-red-600">{t('admin.form.errors.description')}</span>}</label></div></section>
    <section className="card-surface p-5 sm:p-6"><h2 className="font-display text-2xl font-bold">{t('admin.form.photo')}</h2><div className="mt-5 grid gap-5 md:grid-cols-[1fr_220px]">{field('image')}<img src={values.image || fallbackImage} onError={(event) => { event.currentTarget.src = fallbackImage }} alt={t('admin.form.photoPreview')} className="aspect-[4/3] w-full rounded-xl object-cover" /></div><button type="button" onClick={() => update('image', sampleImage)} className="focus-ring mt-3 rounded-xl bg-coffee-100 px-4 py-2 text-sm font-bold">{t('admin.form.useSamplePhoto')}</button></section>
    <section className="card-surface p-5 sm:p-6"><h2 className="font-display text-2xl font-bold">{t('admin.form.operations')}</h2><div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{field('open', 'time')}{field('close', 'time')}{field('rating', 'number', { min: 0, max: 5, step: 0.1 })}{field('reviewCount', 'number', { min: 0, step: 1 })}{field('priceMin', 'number', { min: 0, step: 'any' })}{field('priceMax', 'number', { min: 0, step: 'any' })}</div><fieldset className="mt-5"><legend className="text-sm font-bold">{t('admin.form.amenities')}</legend><div className="mt-3 flex flex-wrap gap-2">{amenities.map((item) => <label key={item} className={`cursor-pointer rounded-xl border px-3 py-2 text-sm font-semibold ${values.amenities.includes(item) ? 'border-coffee-700 bg-coffee-100' : 'border-coffee-200 bg-white'}`}><input type="checkbox" checked={values.amenities.includes(item)} onChange={() => toggleAmenity(item)} className="me-2 accent-coffee-700" />{t(`amenities.${item}`)}</label>)}</div></fieldset></section>
    <section className="card-surface p-5 sm:p-6"><h2 className="font-display text-2xl font-bold">{t('admin.form.location')}</h2><p className="mt-2 text-sm text-coffee-600">{t('admin.form.locationHint')}</p><CoffeeMap cafes={[]} selectedLocation={location} onLocationSelect={(coordinates) => { update('latitude', coordinates.latitude.toFixed(6)); update('longitude', coordinates.longitude.toFixed(6)) }} className="mt-5 h-[420px]" /><details className="mt-5 rounded-xl bg-coffee-50 p-4"><summary className="cursor-pointer text-sm font-bold">{t('admin.form.advanced')}</summary><div className="mt-4 grid gap-4 sm:grid-cols-2">{field('latitude', 'number', { step: 'any' })}{field('longitude', 'number', { step: 'any' })}</div></details></section>
    <div className="sticky bottom-3 z-20 flex justify-end gap-3 rounded-2xl border border-coffee-100 bg-white/95 p-4 shadow-soft backdrop-blur"><button type="button" onClick={onCancel} className="focus-ring rounded-xl border border-coffee-200 px-5 py-3 text-sm font-bold">{t('common.cancel')}</button><button type="submit" disabled={saving} className="focus-ring rounded-xl bg-coffee-950 px-6 py-3 text-sm font-bold text-white disabled:opacity-60">{saving ? t('common.saving') : t('admin.form.submit')}</button></div>
  </form>
}
