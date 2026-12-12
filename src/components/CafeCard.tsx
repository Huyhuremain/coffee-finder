import { ArrowUpRight, Heart, MapPin, Star } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext'
import { useFormat } from '../hooks/useFormat'
import type { CafeWithDistance } from '../types/cafe'
import { isCafeOpen } from '../utils/opening'
import DemoBadge from './DemoBadge'

export const fallbackImage = 'data:image/svg+xml;charset=UTF-8,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"%3E%3Crect fill="%23e9dacb" width="800" height="600"/%3E%3Ctext fill="%236e4838" font-family="Arial" font-size="30" text-anchor="middle" x="400" y="300"%3ECoffee Finder%3C/text%3E%3C/svg%3E'

export default function CafeCard({ cafe, compact = false, selected = false, onSelect }: { cafe: CafeWithDistance; compact?: boolean; selected?: boolean; onSelect?: () => void }) {
  const { t } = useTranslation()
  const format = useFormat()
  const { isFavorite, toggleFavorite } = useFavorites()
  const favorite = isFavorite(cafe.id)
  const open = isCafeOpen(cafe)

  return (
    <article onClick={onSelect} className={`group overflow-hidden rounded-[1.5rem] border bg-white transition duration-300 hover:-translate-y-1 hover:shadow-soft ${selected ? 'border-coffee-600 ring-2 ring-coffee-200' : 'border-coffee-100'} ${compact ? 'sm:grid sm:grid-cols-[180px_1fr]' : ''}`}>
      <div className={`relative overflow-hidden ${compact ? 'h-52 sm:h-full' : 'aspect-[4/3]'}`}>
        <img src={cafe.images[0]} alt={t('common.photoAlt', { name: cafe.name })} onError={(event) => { event.currentTarget.src = fallbackImage }} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
        <DemoBadge className="absolute start-3 top-3" />
        <button type="button" onClick={(event) => { event.stopPropagation(); toggleFavorite(cafe.id, cafe.name) }} className="focus-ring absolute end-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/95 text-coffee-950 shadow-md transition hover:scale-105" aria-label={t(favorite ? 'favorites.remove' : 'favorites.add', { name: cafe.name })}>
          <Heart className={`h-5 w-5 ${favorite ? 'fill-rose-500 text-rose-500' : ''}`} />
        </button>
      </div>
      <div className="flex flex-col p-5">
        <div className="mb-2 flex items-start justify-between gap-3"><h3 className="font-display text-xl font-bold leading-tight text-coffee-950">{cafe.name}</h3><span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${open ? 'bg-emerald-50 text-emerald-700' : 'bg-stone-100 text-stone-600'}`}>{open ? t('common.openNow') : t('common.closed')}</span></div>
        <p className="flex items-start gap-1.5 text-sm text-coffee-600"><MapPin className="mt-0.5 h-4 w-4 shrink-0" />{cafe.district}, {format.city(cafe.cityId)}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <span className="flex items-center gap-1 font-bold"><Star className="h-4 w-4 fill-amber-400 text-amber-400" />{format.rating(cafe.rating)}<span className="font-normal text-coffee-500">({format.number(cafe.reviewCount)})</span></span>
          {cafe.distance !== undefined && <span className="text-coffee-600">{format.distance(cafe.distance)}</span>}
        </div>
        <Link to={`/cafes/${cafe.id}`} onClick={(event) => event.stopPropagation()} className="focus-ring mt-5 inline-flex w-fit items-center gap-2 rounded-xl bg-coffee-950 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-coffee-800">{t('common.viewDetails')} <ArrowUpRight className="rtl:-scale-x-100 h-4 w-4" /></Link>
      </div>
    </article>
  )
}
