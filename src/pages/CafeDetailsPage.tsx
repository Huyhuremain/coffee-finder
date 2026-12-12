import { ArrowLeft, Car, Clock3, ExternalLink, Heart, MapPin, Navigation, Star, WalletCards, Wifi, Wind, Zap } from 'lucide-react'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate, useParams } from 'react-router-dom'
import CoffeeMap from '../components/CoffeeMap'
import { fallbackImage } from '../components/CafeCard'
import DemoBadge from '../components/DemoBadge'
import { ErrorState } from '../components/States'
import { useFavorites } from '../context/FavoritesContext'
import { useLocation } from '../context/LocationContext'
import { useCafeData } from '../context/CafeDataContext'
import type { Amenity, CafeWithDistance } from '../types/cafe'
import { useFormat } from '../hooks/useFormat'
import { haversineDistance } from '../utils/distance'
import { isCafeOpen } from '../utils/opening'

const amenityIcons: Partial<Record<Amenity, React.ReactNode>> = { wifi: <Wifi />, power: <Zap />, airConditioning: <Wind />, parking: <Car /> }

export default function CafeDetailsPage() {
  const { t } = useTranslation()
  const format = useFormat()
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const { location } = useLocation()
  const { isFavorite, toggleFavorite } = useFavorites()
  const { getCafeById, loading } = useCafeData()
  const cafe: CafeWithDistance | undefined = useMemo(() => {
    const result = getCafeById(id)
    return result ? { ...result, distance: haversineDistance(location, result) } : undefined
  }, [getCafeById, id, location])
  const notFound = !cafe

  if (loading) return <div className="page-shell py-12"><div className="h-[520px] animate-pulse rounded-[2rem] bg-coffee-100" /></div>
  if (notFound || !cafe) return <div className="page-shell py-16"><ErrorState message={t('cafe.notFound')} /><div className="mt-5 text-center"><Link to="/explore" className="focus-ring inline-flex rounded-xl bg-coffee-950 px-5 py-3 text-sm font-bold text-white">{t('cafe.backToExplore')}</Link></div></div>

  const favorite = isFavorite(cafe.id)
  const open = isCafeOpen(cafe)
  const mapUrl = `https://www.openstreetmap.org/?mlat=${cafe.latitude}&mlon=${cafe.longitude}#map=16/${cafe.latitude}/${cafe.longitude}`

  return (
    <div className="page-shell py-6 sm:py-10">
      <button type="button" onClick={() => navigate(-1)} className="focus-ring mb-5 inline-flex items-center gap-2 rounded-xl px-2 py-2 text-sm font-bold text-coffee-700 hover:bg-coffee-100"><ArrowLeft className="h-4 w-4 rtl:-scale-x-100" />{t('cafe.back')}</button>
      <div className="relative overflow-hidden rounded-[2rem] bg-coffee-950 text-white">
        <img src={cafe.images[0]} alt={t('common.photoAlt', { name: cafe.name })} onError={(event) => { event.currentTarget.src = fallbackImage }} className="h-[380px] w-full object-cover opacity-65 sm:h-[520px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-coffee-950 via-coffee-950/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10"><DemoBadge dark /><div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div><h1 className="font-display text-4xl font-bold sm:text-6xl">{cafe.name}</h1><p className="mt-3 flex items-center gap-2 text-coffee-200"><MapPin className="h-4 w-4" />{cafe.address}, {cafe.district}, {format.city(cafe.cityId)}</p><div className="mt-4 flex flex-wrap items-center gap-4 text-sm"><span className="flex items-center gap-1.5 font-bold"><Star className="h-5 w-5 fill-amber-400 text-amber-400" />{format.rating(cafe.rating)} <span className="font-normal text-coffee-300">({t('cafe.reviews', { count: cafe.reviewCount })})</span></span><span>{format.distance(cafe.distance)}</span></div></div><button type="button" onClick={() => toggleFavorite(cafe.id, cafe.name)} className="focus-ring inline-flex w-fit items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-coffee-950"><Heart className={`h-5 w-5 ${favorite ? 'fill-rose-500 text-rose-500' : ''}`} />{favorite ? t('cafe.saved') : t('cafe.save')}</button></div></div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-8">
          <section className="card-surface p-6 sm:p-8"><p className="eyebrow">{t('cafe.aboutEyebrow')}</p><h2 className="mt-2 font-display text-3xl font-bold">{t('cafe.aboutTitle')}</h2><p className="mt-4 max-w-3xl leading-7 text-coffee-600">{cafe.description}</p><p className="mt-4 rounded-xl bg-coffee-50 px-4 py-3 text-sm text-coffee-600">{t('cafe.disclaimer')}</p></section>
          <section><div className="mb-4"><p className="eyebrow">{t('cafe.amenitiesEyebrow')}</p><h2 className="mt-2 font-display text-3xl font-bold">{t('cafe.amenitiesTitle')}</h2></div><div className="grid gap-3 sm:grid-cols-2">{cafe.amenities.map((amenity) => <div key={amenity} className="flex items-center gap-3 rounded-2xl border border-coffee-100 bg-white p-4 font-semibold"><span className="grid h-10 w-10 place-items-center rounded-xl bg-coffee-100 text-coffee-700">{amenityIcons[amenity] ?? <Star className="h-5 w-5" />}</span>{t(`amenities.${amenity}`)}</div>)}</div></section>
          <section><div className="mb-4"><p className="eyebrow">{t('cafe.mapEyebrow')}</p><h2 className="mt-2 font-display text-3xl font-bold">{t('cafe.mapTitle')}</h2></div><CoffeeMap cafes={[cafe]} userLocation={location} selectedId={cafe.id} className="h-[480px]" /></section>
        </div>
        <aside className="h-fit space-y-4 lg:sticky lg:top-24">
          <div className="card-surface p-6"><h2 className="font-display text-2xl font-bold">{t('cafe.quickInfo')}</h2><dl className="mt-5 space-y-5"><InfoRow icon={<Clock3 />} label={t('cafe.hours')} value={format.hours(cafe)} note={`${open ? t('common.openNow') : t('common.closed')} · ${t('cafe.hoursNote', { city: format.city(cafe.cityId) })}`} /><InfoRow icon={<WalletCards />} label={t('cafe.price')} value={format.price(cafe)} /><InfoRow icon={<Navigation />} label={t('cafe.distance')} value={format.distance(cafe.distance)} /></dl></div>
          <a href={mapUrl} target="_blank" rel="noreferrer" className="focus-ring flex w-full items-center justify-center gap-2 rounded-2xl bg-coffee-950 px-5 py-4 text-sm font-bold text-white hover:bg-coffee-800"><ExternalLink className="h-4 w-4" />{t('cafe.openMap')}</a>
          <p className="text-center text-xs leading-5 text-coffee-500">{t('cafe.openMapNote')}</p>
        </aside>
      </div>
    </div>
  )
}

function InfoRow({ icon, label, value, note }: { icon: React.ReactNode; label: string; value: string; note?: string }) {
  return <div><dt className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-coffee-500"><span className="h-5 w-5 text-coffee-600 [&>svg]:h-5 [&>svg]:w-5" aria-hidden="true">{icon}</span>{label}</dt><dd className="mt-1 ps-8 font-semibold">{value}</dd>{note && <dd className="mt-1 ps-8 text-xs text-coffee-500">{note}</dd>}</div>
}
