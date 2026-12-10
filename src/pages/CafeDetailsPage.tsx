import { ArrowLeft, Car, Clock3, ExternalLink, Heart, MapPin, Navigation, Star, WalletCards, Wifi, Wind, Zap } from 'lucide-react'
import { useMemo } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import CoffeeMap from '../components/CoffeeMap'
import { fallbackImage } from '../components/CafeCard'
import DemoBadge from '../components/DemoBadge'
import { ErrorState } from '../components/States'
import { useFavorites } from '../context/FavoritesContext'
import { useLocation } from '../context/LocationContext'
import { useCafeData } from '../context/CafeDataContext'
import type { Amenity, CafeWithDistance } from '../types/cafe'
import { haversineDistance, formatDistance } from '../utils/distance'
import { isCafeOpen } from '../utils/opening'

const amenityIcons: Partial<Record<Amenity, React.ReactNode>> = { 'Wi-Fi': <Wifi />, 'Ổ điện': <Zap />, 'Máy lạnh': <Wind />, 'Chỗ đỗ xe': <Car /> }

export default function CafeDetailsPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const { location } = useLocation()
  const { isFavorite, toggleFavorite } = useFavorites()
  const { getCafeById, loading } = useCafeData()
  const cafe: CafeWithDistance | undefined = useMemo(() => {
    const result = getCafeById(id)
    return result ? { ...result, distance: location ? haversineDistance(location, { latitude: result.latitude, longitude: result.longitude }) : undefined } : undefined
  }, [getCafeById, id, location])
  const notFound = !cafe

  if (loading) return <div className="page-shell py-12"><div className="h-[520px] animate-pulse rounded-[2rem] bg-coffee-100" /></div>
  if (notFound || !cafe) return <div className="page-shell py-16"><ErrorState message="Không tìm thấy quán với ID này trong bộ dữ liệu minh họa." /><div className="mt-5 text-center"><Link to="/explore" className="focus-ring inline-flex rounded-xl bg-coffee-950 px-5 py-3 text-sm font-bold text-white">Quay lại khám phá</Link></div></div>

  const favorite = isFavorite(cafe.id)
  const open = isCafeOpen(cafe)
  const directionsUrl = `https://www.openstreetmap.org/?mlat=${cafe.latitude}&mlon=${cafe.longitude}#map=16/${cafe.latitude}/${cafe.longitude}`

  return (
    <div className="page-shell py-6 sm:py-10">
      <button type="button" onClick={() => navigate(-1)} className="focus-ring mb-5 inline-flex items-center gap-2 rounded-xl px-2 py-2 text-sm font-bold text-coffee-700 hover:bg-coffee-100"><ArrowLeft className="h-4 w-4" />Quay lại</button>
      <div className="relative overflow-hidden rounded-[2rem] bg-coffee-950 text-white">
        <img src={cafe.images[0]} alt={`Không gian minh họa của ${cafe.name}`} onError={(event) => { event.currentTarget.src = fallbackImage }} className="h-[380px] w-full object-cover opacity-65 sm:h-[520px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-coffee-950 via-coffee-950/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10"><DemoBadge className="border-coffee-500 bg-coffee-950/80 text-coffee-100" /><div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div><h1 className="font-display text-4xl font-bold sm:text-6xl">{cafe.name}</h1><p className="mt-3 flex items-center gap-2 text-coffee-200"><MapPin className="h-4 w-4" />{cafe.address}, {cafe.city}</p><div className="mt-4 flex flex-wrap items-center gap-4 text-sm"><span className="flex items-center gap-1.5 font-bold"><Star className="h-5 w-5 fill-amber-400 text-amber-400" />{cafe.rating} <span className="font-normal text-coffee-300">({cafe.reviewCount.toLocaleString('vi-VN')} đánh giá demo)</span></span><span>{formatDistance(cafe.distance)}</span></div></div><button type="button" onClick={() => toggleFavorite(cafe.id, cafe.name)} className="focus-ring inline-flex w-fit items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-coffee-950"><Heart className={`h-5 w-5 ${favorite ? 'fill-rose-500 text-rose-500' : ''}`} />{favorite ? 'Đã lưu' : 'Lưu yêu thích'}</button></div></div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-8">
          <section className="card-surface p-6 sm:p-8"><p className="eyebrow">Về không gian</p><h2 className="mt-2 font-display text-3xl font-bold">Một góc để chậm lại</h2><p className="mt-4 max-w-3xl leading-7 text-coffee-600">{cafe.description}</p><p className="mt-4 rounded-xl bg-coffee-50 px-4 py-3 text-sm text-coffee-600">Thông tin, đánh giá và giờ hoạt động trên trang này hoàn toàn là dữ liệu minh họa, không đại diện cho địa điểm ngoài đời thực.</p></section>
          <section><div className="mb-4"><p className="eyebrow">Tiện ích</p><h2 className="mt-2 font-display text-3xl font-bold">Có gì ở đây?</h2></div><div className="grid gap-3 sm:grid-cols-2">{cafe.amenities.map((amenity) => <div key={amenity} className="flex items-center gap-3 rounded-2xl border border-coffee-100 bg-white p-4 font-semibold"><span className="grid h-10 w-10 place-items-center rounded-xl bg-coffee-100 text-coffee-700">{amenityIcons[amenity] ?? <Star className="h-5 w-5" />}</span>{amenity}</div>)}</div></section>
          <section><div className="mb-4"><p className="eyebrow">Vị trí minh họa</p><h2 className="mt-2 font-display text-3xl font-bold">Trên bản đồ</h2></div><CoffeeMap cafes={[cafe]} userLocation={location} selectedId={cafe.id} className="h-[480px]" /></section>
        </div>
        <aside className="h-fit space-y-4 lg:sticky lg:top-24">
          <div className="card-surface p-6"><h2 className="font-display text-2xl font-bold">Thông tin nhanh</h2><dl className="mt-5 space-y-5"><InfoRow icon={<Clock3 />} label="Giờ hoạt động" value={`${cafe.openingHours.open} – ${cafe.openingHours.close}`} note={open ? 'Đang mở theo giờ demo' : 'Đã đóng theo giờ demo'} /><InfoRow icon={<WalletCards />} label="Khoảng giá" value={cafe.priceRange} /><InfoRow icon={<Navigation />} label="Khoảng cách" value={formatDistance(cafe.distance)} /></dl></div>
          <a href={directionsUrl} target="_blank" rel="noreferrer" className="focus-ring flex w-full items-center justify-center gap-2 rounded-2xl bg-coffee-950 px-5 py-4 text-sm font-bold text-white hover:bg-coffee-800"><ExternalLink className="h-4 w-4" />Chỉ đường đến tọa độ demo</a>
          <p className="text-center text-xs leading-5 text-coffee-500">Liên kết mở dịch vụ bản đồ bên ngoài với tọa độ mô phỏng. Không có tuyến đường giả được tạo trong ứng dụng.</p>
        </aside>
      </div>
    </div>
  )
}

function InfoRow({ icon, label, value, note }: { icon: React.ReactNode; label: string; value: string; note?: string }) {
  return <div className="flex gap-3"><span className="mt-0.5 h-5 w-5 text-coffee-600">{icon}</span><div><dt className="text-xs font-bold uppercase tracking-wider text-coffee-500">{label}</dt><dd className="mt-1 font-semibold">{value}</dd>{note && <dd className="mt-1 text-xs text-coffee-500">{note}</dd>}</div></div>
}
