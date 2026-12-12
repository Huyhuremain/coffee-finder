import { ArrowRight, Clock3, Coffee, MapPin, Pencil, Plus, Star } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { useCafeData } from '../../context/CafeDataContext'
import { cities } from '../../data/cities'
import { useFormat } from '../../hooks/useFormat'
import { isCafeOpen } from '../../utils/opening'
import { getCafeTrendScore } from '../../utils/ranking'

export default function AdminDashboardPage() {
  const { t } = useTranslation()
  const format = useFormat()
  const { cafes } = useCafeData()
  const featured = [...cafes].sort((a, b) => getCafeTrendScore(b, '7d') - getCafeTrendScore(a, '7d')).slice(0, 4)
  const cityCounts = cities.map(({ id }) => ({ id, count: cafes.filter((cafe) => cafe.cityId === id).length }))
  return <div>
    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div><p className="eyebrow">{t('admin.dashboard.nav')}</p><h1 className="mt-2 font-display text-4xl font-bold">{t('admin.dashboard.title')}</h1><p className="mt-2 text-coffee-600">{t('admin.dashboard.description')}</p></div><div className="flex gap-2"><Link to="/admin/cafes/new" className="focus-ring inline-flex items-center gap-2 rounded-xl bg-coffee-950 px-4 py-3 text-sm font-bold text-white"><Plus className="h-4 w-4" />{t('admin.cafes.add')}</Link><Link to="/admin/editor" className="focus-ring inline-flex items-center gap-2 rounded-xl border border-coffee-200 bg-white px-4 py-3 text-sm font-bold"><Pencil className="h-4 w-4" />{t('admin.dashboard.editSite')}</Link></div></div>
    <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><Stat icon={<Coffee />} label={t('admin.dashboard.total')} value={cafes.length} /><Stat icon={<Star />} label={t('admin.dashboard.highRated')} value={cafes.filter((cafe) => cafe.rating >= 4.5).length} /><Stat icon={<MapPin />} label={t('admin.dashboard.cities')} value={cityCounts.filter((item) => item.count > 0).length} /><Stat icon={<Clock3 />} label={t('common.openNow')} value={cafes.filter((cafe) => isCafeOpen(cafe)).length} /></div>
    <section className="mt-8 card-surface p-5 sm:p-6"><h2 className="font-display text-2xl font-bold">{t('admin.dashboard.byCity')}</h2><div className="mt-5 grid gap-3 sm:grid-cols-3">{cityCounts.map((item) => <div key={item.id} className="rounded-xl bg-coffee-50 p-4"><p className="text-sm text-coffee-600">{format.city(item.id)}</p><p className="mt-1 text-2xl font-bold">{item.count}</p></div>)}</div></section>
    <section className="mt-8 card-surface p-5 sm:p-6"><div className="flex items-center justify-between"><div><p className="eyebrow">{t('admin.dashboard.featuredEyebrow')}</p><h2 className="mt-1 font-display text-2xl font-bold">{t('admin.dashboard.featured')}</h2></div><Link to="/admin/cafes" className="focus-ring flex items-center gap-1 rounded-lg px-2 py-2 text-sm font-bold">{t('common.viewAll')} <ArrowRight className="rtl:-scale-x-100 h-4 w-4" /></Link></div><div className="mt-5 grid gap-3 md:grid-cols-2">{featured.map((cafe) => <Link key={cafe.id} to={`/admin/cafes/${cafe.id}/edit`} className="focus-ring flex items-center justify-between rounded-xl border border-coffee-100 p-4 hover:bg-coffee-50"><div><p className="font-bold">{cafe.name}</p><p className="mt-1 text-sm text-coffee-600">{cafe.district}, {format.city(cafe.cityId)}</p></div><span className="flex items-center gap-1 text-sm font-bold"><Star className="h-4 w-4 fill-amber-400 text-amber-400" />{format.rating(cafe.rating)}</span></Link>)}</div></section>
  </div>
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
  return <div className="card-surface p-5"><span className="grid h-10 w-10 place-items-center rounded-xl bg-coffee-100 text-coffee-700">{icon}</span><p className="mt-4 text-sm text-coffee-600">{label}</p><p className="mt-1 text-3xl font-bold">{value}</p></div>
}
