import { useMemo, useState } from 'react'
import { fallbackImage } from '../CafeCard'
import CoffeeMap from '../CoffeeMap'
import { demoCityCoordinates } from '../../context/LocationContext'
import type { Amenity, Cafe, City, Coordinates } from '../../types/cafe'
import { normalizeText } from '../../utils/text'

const cities: City[] = ['Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng']
const amenities: Amenity[] = ['Wi-Fi', 'Ổ điện', 'Máy lạnh', 'Chỗ đỗ xe', 'Ngoài trời', 'Yên tĩnh', 'Pet friendly']
const sampleImage = 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=82'

export interface CafeFormValues {
  name: string; description: string; city: City; district: string; address: string
  latitude: string; longitude: string; rating: string; reviewCount: string; image: string
  open: string; close: string; priceRange: string; amenities: Amenity[]
}

export function validateCafeForm(values: CafeFormValues): Partial<Record<keyof CafeFormValues, string>> {
  const errors: Partial<Record<keyof CafeFormValues, string>> = {}
  if (!values.name.trim()) errors.name = 'Vui lòng nhập tên quán.'
  if (!values.description.trim()) errors.description = 'Vui lòng nhập mô tả.'
  if (!values.district.trim()) errors.district = 'Vui lòng nhập quận hoặc huyện.'
  if (!values.address.trim()) errors.address = 'Vui lòng nhập địa chỉ.'
  const latitude = Number(values.latitude); const longitude = Number(values.longitude)
  if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) errors.latitude = 'Vĩ độ phải từ -90 đến 90.'
  if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) errors.longitude = 'Kinh độ phải từ -180 đến 180.'
  const rating = Number(values.rating); const reviews = Number(values.reviewCount)
  if (!Number.isFinite(rating) || rating < 0 || rating > 5) errors.rating = 'Điểm đánh giá phải từ 0 đến 5.'
  if (!Number.isInteger(reviews) || reviews < 0) errors.reviewCount = 'Số lượt đánh giá phải là số nguyên không âm.'
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(values.open)) errors.open = 'Giờ mở cửa chưa hợp lệ.'
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(values.close)) errors.close = 'Giờ đóng cửa chưa hợp lệ.'
  if (!values.priceRange.trim()) errors.priceRange = 'Vui lòng nhập khoảng giá.'
  try { const url = new URL(values.image); if (!['http:', 'https:'].includes(url.protocol)) throw new Error() } catch { errors.image = 'Nhập URL ảnh bắt đầu bằng http:// hoặc https://.' }
  return errors
}

function initialValues(cafe?: Cafe): CafeFormValues {
  const center = demoCityCoordinates['Hà Nội']
  return cafe ? { name: cafe.name, description: cafe.description, city: cafe.city, district: cafe.district, address: cafe.address, latitude: String(cafe.latitude), longitude: String(cafe.longitude), rating: String(cafe.rating), reviewCount: String(cafe.reviewCount), image: cafe.images[0] ?? sampleImage, open: cafe.openingHours.open, close: cafe.openingHours.close, priceRange: cafe.priceRange, amenities: [...cafe.amenities] } : { name: '', description: '', city: 'Hà Nội', district: '', address: '', latitude: String(center.latitude), longitude: String(center.longitude), rating: '0', reviewCount: '0', image: sampleImage, open: '07:00', close: '22:00', priceRange: '40.000–80.000đ', amenities: ['Wi-Fi'] }
}

export default function CafeForm({ cafe, existingIds, saving, onSubmit, onCancel }: { cafe?: Cafe; existingIds: string[]; saving: boolean; onSubmit: (cafe: Cafe) => Promise<void>; onCancel: () => void }) {
  const [values, setValues] = useState<CafeFormValues>(() => initialValues(cafe))
  const [errors, setErrors] = useState<Partial<Record<keyof CafeFormValues, string>>>({})
  const location = useMemo<Coordinates>(() => ({ latitude: Number(values.latitude) || 0, longitude: Number(values.longitude) || 0 }), [values.latitude, values.longitude])
  const update = <K extends keyof CafeFormValues>(key: K, value: CafeFormValues[K]) => { setValues((current) => ({ ...current, [key]: value })); setErrors((current) => ({ ...current, [key]: undefined })) }
  const chooseCity = (city: City) => { const center = demoCityCoordinates[city]; setValues((current) => ({ ...current, city, latitude: String(center.latitude), longitude: String(center.longitude) })) }
  const toggleAmenity = (amenity: Amenity) => update('amenities', values.amenities.includes(amenity) ? values.amenities.filter((item) => item !== amenity) : [...values.amenities, amenity])

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    const nextErrors = validateCafeForm(values)
    if (Object.keys(nextErrors).length) { setErrors(nextErrors); return }
    const base = normalizeText(values.name).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'quan-ca-phe'
    let id = cafe?.id ?? base; let suffix = 2
    while (!cafe && existingIds.includes(id)) { id = `${base}-${suffix++}` }
    await onSubmit({ id, name: values.name.trim(), description: values.description.trim(), city: values.city, district: values.district.trim(), address: values.address.trim(), latitude: Number(values.latitude), longitude: Number(values.longitude), rating: Number(values.rating), reviewCount: Number(values.reviewCount), images: [values.image], openingHours: { open: values.open, close: values.close }, priceRange: values.priceRange.trim(), amenities: values.amenities, popularityScore: cafe?.popularityScore ?? 0, trend7d: cafe?.trend7d ?? { views: 0, saves: 0, growthPercent: 0 }, trend30d: cafe?.trend30d ?? { views: 0, saves: 0, growthPercent: 0 } })
  }

  const field = (key: keyof CafeFormValues, label: string, type = 'text', props: React.InputHTMLAttributes<HTMLInputElement> = {}) => <label className="block text-sm font-bold">{label}<input type={type} value={String(values[key])} onChange={(event) => update(key, event.target.value as never)} className={`focus-ring mt-2 h-11 w-full rounded-xl border bg-white px-3 font-normal ${errors[key] ? 'border-red-500' : 'border-coffee-200'}`} {...props} />{errors[key] && <span className="mt-1 block text-xs font-medium text-red-600">{errors[key]}</span>}</label>

  return <form onSubmit={submit} className="space-y-6">
    <section className="card-surface p-5 sm:p-6"><h2 className="font-display text-2xl font-bold">Thông tin cơ bản</h2><div className="mt-5 grid gap-5 sm:grid-cols-2">{field('name', 'Tên quán')}<label className="block text-sm font-bold">Thành phố<select value={values.city} onChange={(event) => chooseCity(event.target.value as City)} className="focus-ring mt-2 h-11 w-full rounded-xl border border-coffee-200 bg-white px-3 font-normal">{cities.map((city) => <option key={city}>{city}</option>)}</select></label>{field('district', 'Quận / huyện')}{field('address', 'Địa chỉ')}<label className="block text-sm font-bold sm:col-span-2">Mô tả<textarea value={values.description} onChange={(event) => update('description', event.target.value)} rows={4} className={`focus-ring mt-2 w-full rounded-xl border bg-white p-3 font-normal ${errors.description ? 'border-red-500' : 'border-coffee-200'}`} />{errors.description && <span className="mt-1 block text-xs text-red-600">{errors.description}</span>}</label></div></section>
    <section className="card-surface p-5 sm:p-6"><h2 className="font-display text-2xl font-bold">Ảnh quán</h2><div className="mt-5 grid gap-5 md:grid-cols-[1fr_220px]">{field('image', 'URL ảnh')}<img src={values.image || fallbackImage} onError={(event) => { event.currentTarget.src = fallbackImage }} alt="Xem trước ảnh quán" className="aspect-[4/3] w-full rounded-xl object-cover" /></div><button type="button" onClick={() => update('image', sampleImage)} className="focus-ring mt-3 rounded-xl bg-coffee-100 px-4 py-2 text-sm font-bold">Dùng ảnh mẫu</button></section>
    <section className="card-surface p-5 sm:p-6"><h2 className="font-display text-2xl font-bold">Hoạt động và tiện ích</h2><div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{field('open', 'Giờ mở cửa', 'time')}{field('close', 'Giờ đóng cửa', 'time')}{field('rating', 'Điểm đánh giá', 'number', { min: 0, max: 5, step: 0.1 })}{field('reviewCount', 'Số lượt đánh giá', 'number', { min: 0, step: 1 })}<div className="lg:col-span-2">{field('priceRange', 'Khoảng giá')}</div></div><fieldset className="mt-5"><legend className="text-sm font-bold">Tiện ích</legend><div className="mt-3 flex flex-wrap gap-2">{amenities.map((item) => <label key={item} className={`cursor-pointer rounded-xl border px-3 py-2 text-sm font-semibold ${values.amenities.includes(item) ? 'border-coffee-700 bg-coffee-100' : 'border-coffee-200 bg-white'}`}><input type="checkbox" checked={values.amenities.includes(item)} onChange={() => toggleAmenity(item)} className="mr-2 accent-coffee-700" />{item}</label>)}</div></fieldset></section>
    <section className="card-surface p-5 sm:p-6"><h2 className="font-display text-2xl font-bold">Vị trí</h2><p className="mt-2 text-sm text-coffee-600">Nhấp vào bản đồ để đặt vị trí quán.</p><CoffeeMap cafes={[]} selectedLocation={location} onLocationSelect={(coordinates) => { update('latitude', coordinates.latitude.toFixed(6)); update('longitude', coordinates.longitude.toFixed(6)) }} className="mt-5 h-[420px]" /><details className="mt-5 rounded-xl bg-coffee-50 p-4"><summary className="cursor-pointer text-sm font-bold">Tùy chọn nâng cao: nhập tọa độ</summary><div className="mt-4 grid gap-4 sm:grid-cols-2">{field('latitude', 'Vĩ độ', 'number', { step: 'any' })}{field('longitude', 'Kinh độ', 'number', { step: 'any' })}</div></details></section>
    <div className="sticky bottom-3 z-20 flex justify-end gap-3 rounded-2xl border border-coffee-100 bg-white/95 p-4 shadow-soft backdrop-blur"><button type="button" onClick={onCancel} className="focus-ring rounded-xl border border-coffee-200 px-5 py-3 text-sm font-bold">Hủy</button><button type="submit" disabled={saving} className="focus-ring rounded-xl bg-coffee-950 px-6 py-3 text-sm font-bold text-white disabled:opacity-60">{saving ? 'Đang lưu...' : 'Lưu quán'}</button></div>
  </form>
}
