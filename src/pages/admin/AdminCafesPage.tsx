import { ExternalLink, Pencil, Plus, Search, Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { fallbackImage } from '../../components/CafeCard'
import { useCafeData } from '../../context/CafeDataContext'
import { useToast } from '../../context/ToastContext'
import { cities } from '../../data/cities'
import { useFormat } from '../../hooks/useFormat'
import { normalizeText } from '../../utils/text'

export default function AdminCafesPage() {
  const { t } = useTranslation()
  const format = useFormat()
  const { cafes, deleteCafe } = useCafeData()
  const { showToast } = useToast()
  const [query, setQuery] = useState('')
  const [cityId, setCityId] = useState('all')
  const filtered = useMemo(() => { const q = normalizeText(query); return cafes.filter((cafe) => (cityId === 'all' || cafe.cityId === cityId) && (!q || normalizeText(`${cafe.name} ${cafe.district} ${cafe.address}`).includes(q))) }, [cafes, query, cityId])
  const remove = async (id: string, name: string) => {
    if (!window.confirm(t('admin.cafes.confirmDelete', { name }))) return
    try { await deleteCafe(id); showToast(t('admin.cafes.deleted', { name }), 'success') } catch { showToast(t('admin.cafes.deleteFailed')) }
  }
  return <div><div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="eyebrow">{t('admin.cafes.nav')}</p><h1 className="mt-2 font-display text-4xl font-bold">{t('admin.cafes.title')}</h1><p className="mt-2 text-coffee-600">{t('admin.cafes.description')}</p></div><Link to="/admin/cafes/new" className="focus-ring inline-flex w-fit items-center gap-2 rounded-xl bg-coffee-950 px-5 py-3 text-sm font-bold text-white"><Plus className="h-4 w-4" />{t('admin.cafes.add')}</Link></div>
    <div className="mt-7 grid gap-3 rounded-2xl border border-coffee-100 bg-white p-4 sm:grid-cols-[1fr_240px]"><label className="flex items-center gap-3 rounded-xl border border-coffee-200 px-3"><Search className="h-4 w-4 text-coffee-500" /><span className="sr-only">{t('admin.cafes.search')}</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('admin.cafes.searchPlaceholder')} className="focus-ring h-11 min-w-0 flex-1 bg-transparent text-sm" /></label><select value={cityId} onChange={(event) => setCityId(event.target.value)} aria-label={t('explore.city')} className="focus-ring h-11 rounded-xl border border-coffee-200 bg-white px-3 text-sm font-semibold"><option value="all">{t('common.allCities')}</option>{cities.map(({ id }) => <option key={id} value={id}>{format.city(id)}</option>)}</select></div>
    <p className="mt-4 text-sm text-coffee-600">{t('admin.cafes.count', { count: filtered.length })}</p><div className="mt-4 grid gap-3">{filtered.map((cafe) => <article key={cafe.id} className="grid gap-4 rounded-2xl border border-coffee-100 bg-white p-4 sm:grid-cols-[88px_1fr_auto] sm:items-center"><img src={cafe.images[0]} onError={(event) => { event.currentTarget.src = fallbackImage }} alt="" className="h-20 w-20 rounded-xl object-cover" /><div><h2 className="font-display text-lg font-bold">{cafe.name}</h2><p className="mt-1 text-sm text-coffee-600">{cafe.district}, {format.city(cafe.cityId)}</p><p className="mt-1 text-xs text-coffee-500">{t('admin.cafes.stars', { rating: format.rating(cafe.rating) })} · {format.hours(cafe)}</p></div><div className="flex flex-wrap gap-2"><Link to={`/cafes/${cafe.id}`} className="focus-ring rounded-lg border border-coffee-200 p-2.5" aria-label={t('admin.cafes.view', { name: cafe.name })}><ExternalLink className="h-4 w-4" /></Link><Link to={`/admin/cafes/${cafe.id}/edit`} className="focus-ring rounded-lg border border-coffee-200 p-2.5" aria-label={t('admin.cafes.edit', { name: cafe.name })}><Pencil className="h-4 w-4" /></Link><button type="button" onClick={() => remove(cafe.id, cafe.name)} className="focus-ring rounded-lg border border-red-200 p-2.5 text-red-600" aria-label={t('admin.cafes.delete', { name: cafe.name })}><Trash2 className="h-4 w-4" /></button></div></article>)}</div>
    {filtered.length === 0 && <div className="mt-6 rounded-2xl border border-dashed border-coffee-200 bg-white p-10 text-center text-coffee-600">{t('admin.cafes.empty')}</div>}
  </div>
}
