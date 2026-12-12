import { ArrowRight, Compass, LocateFixed, MapPin, Search, Sparkles, Star } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router-dom'
import CafeCard from '../components/CafeCard'
import DemoBadge from '../components/DemoBadge'
import { LoadingCards } from '../components/States'
import { useLocation } from '../context/LocationContext'
import { useCafeData } from '../context/CafeDataContext'
import { useWebsiteConfig, type HomeSectionId } from '../context/WebsiteConfigContext'
import { cities } from '../data/cities'
import { useFormat } from '../hooks/useFormat'
import type { CafeWithDistance } from '../types/cafe'

function Section({ eyebrow, title, description, icon, cafes }: { eyebrow: string; title: string; description: string; icon: React.ReactNode; cafes: CafeWithDistance[] }) {
  const { t } = useTranslation()
  return <section className="py-12 sm:py-16"><div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="eyebrow flex items-center gap-2">{icon}{eyebrow}</p><h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">{title}</h2><p className="mt-2 max-w-2xl text-coffee-600">{description}</p></div><Link to="/explore" className="focus-ring inline-flex w-fit items-center gap-2 rounded-xl px-2 py-2 text-sm font-bold text-coffee-700 hover:bg-coffee-100">{t('common.viewAll')} <ArrowRight className="rtl:-scale-x-100 h-4 w-4" /></Link></div><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{cafes.slice(0, 3).map((cafe) => <CafeCard key={cafe.id} cafe={cafe} />)}</div></section>
}

export default function HomePage() {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const format = useFormat()
  const { location, selectedCityId, locating, requestLocation, selectCity } = useLocation()
  const { getNearbyCafes, getTopRatedCafes, getTrendingCafes, loading } = useCafeData()
  const { config } = useWebsiteConfig()
  const [query, setQuery] = useState('')
  const [period, setPeriod] = useState<'7d' | '30d'>('7d')
  const nearby = useMemo(() => getNearbyCafes(location, 6), [getNearbyCafes, location])
  const topRated = useMemo(() => getTopRatedCafes(6), [getTopRatedCafes])
  const trending = useMemo(() => getTrendingCafes(period, 6), [getTrendingCafes, period])

  const submitSearch = (event: React.FormEvent) => {
    event.preventDefault()
    navigate(`/explore${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`)
  }

  const useCurrentLocation = async () => {
    const success = await requestLocation()
    if (success) navigate('/explore?sort=nearest')
  }

  const renderSection = (id: HomeSectionId) => {
    const section = config.sections[id]
    if (!section.visible) return null
    const eyebrow = t(`home.sections.${id}.eyebrow`)
    const title = section.title || t(`home.sections.${id}.title`)
    const description = section.description || t(`home.sections.${id}.description`)
    if (id === 'nearby') return <Section key={id} eyebrow={eyebrow} title={title} description={description} icon={<Compass className="h-4 w-4" />} cafes={nearby} />
    if (id === 'topRated') return <Section key={id} eyebrow={eyebrow} title={title} description={description} icon={<Star className="h-4 w-4" />} cafes={topRated} />
    return <section key={id} className="py-12 sm:py-16"><div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="eyebrow flex items-center gap-2"><Sparkles className="h-4 w-4" />{eyebrow}</p><h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">{title}</h2><p className="mt-2 max-w-2xl text-coffee-600">{description}</p></div><div className="flex rounded-xl bg-coffee-100 p-1">{(['7d', '30d'] as const).map((value) => <button type="button" key={value} onClick={() => setPeriod(value)} aria-pressed={period === value} className={`focus-ring rounded-lg px-4 py-2 text-sm font-bold ${period === value ? 'bg-white text-coffee-950 shadow-sm' : 'text-coffee-600'}`}>{t('home.days', { count: value === '7d' ? 7 : 30 })}</button>)}</div></div><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{trending.slice(0, 3).map((cafe) => <CafeCard key={cafe.id} cafe={cafe} />)}</div></section>
  }

  return (
    <>
      <section className="page-shell pt-6 sm:pt-10">
        <div className="relative overflow-hidden rounded-[2rem] bg-coffee-950 px-5 py-12 text-white shadow-soft sm:px-10 sm:py-16 lg:min-h-[560px] lg:px-16 lg:py-20">
          <div className="absolute inset-0 opacity-30 [background:radial-gradient(circle_at_80%_20%,#bc987a_0,transparent_35%),radial-gradient(circle_at_20%_90%,#536449_0,transparent_30%)]" />
          <div className="relative z-10 max-w-3xl">
            <DemoBadge dark />
            <p className="mt-8 flex items-center gap-2 text-sm font-semibold text-coffee-200"><Sparkles className="h-4 w-4" />{config.hero.eyebrow || t('home.heroEyebrow')}</p>
            <h1 className="mt-4 font-display text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl">{config.hero.title || t('home.heroTitle')}</h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-coffee-200 sm:text-lg">{config.hero.description || t('home.heroDescription')}</p>
            <form onSubmit={submitSearch} className="mt-8 flex flex-col gap-3 rounded-2xl bg-white p-2 text-coffee-950 sm:flex-row">
              <label className="flex min-w-0 flex-1 items-center gap-3 px-3"><Search className="h-5 w-5 shrink-0 text-coffee-500" /><span className="sr-only">{t('home.searchLabel')}</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={config.hero.searchPlaceholder || t('home.searchPlaceholder')} className="focus-ring h-12 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-coffee-400" /></label>
              <button type="submit" className="focus-ring h-12 rounded-xl bg-coffee-700 px-6 text-sm font-bold text-white hover:bg-coffee-800">{t('home.searchButton')}</button>
            </form>
            <div className="mt-4 flex flex-wrap gap-3">
              <button type="button" onClick={useCurrentLocation} disabled={locating} className="focus-ring inline-flex items-center gap-2 rounded-xl border border-coffee-700 bg-coffee-900/60 px-4 py-3 text-sm font-bold hover:bg-coffee-800 disabled:opacity-60"><LocateFixed className={`h-4 w-4 ${locating ? 'animate-spin' : ''}`} />{locating ? t('location.locating') : t('location.nearMe')}</button>
              <span className="inline-flex items-center gap-2 px-2 text-sm text-coffee-300"><MapPin className="h-4 w-4" />{selectedCityId ? t('location.center', { city: format.city(selectedCityId) }) : t('location.current')}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="page-shell pt-8"><div className="card-surface flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"><div><p className="text-sm font-bold">{t('home.chooseCity')}</p><p className="mt-1 text-xs text-coffee-500">{t('home.chooseCityHint')}</p></div><div className="flex flex-wrap gap-2">{cities.map(({ id }) => <button type="button" key={id} onClick={() => selectCity(id)} aria-pressed={selectedCityId === id} className={`focus-ring rounded-xl px-4 py-2.5 text-sm font-bold transition ${selectedCityId === id ? 'bg-coffee-950 text-white' : 'bg-coffee-50 text-coffee-700 hover:bg-coffee-100'}`}>{format.city(id)}</button>)}</div></div></section>

      <div className="page-shell">
        {loading ? <div className="py-16"><LoadingCards /></div> : config.sectionOrder.map(renderSection)}
      </div>
    </>
  )
}
