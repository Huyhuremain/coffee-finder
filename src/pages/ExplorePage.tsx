import { ChevronDown, List, LocateFixed, Map, RotateCcw, Search, SlidersHorizontal } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router-dom'
import CafeCard from '../components/CafeCard'
import CoffeeMap from '../components/CoffeeMap'
import DemoBadge from '../components/DemoBadge'
import { EmptyState, LoadingCards } from '../components/States'
import { useLocation } from '../context/LocationContext'
import { usePreferences } from '../context/PreferencesContext'
import { cities, isFarFromCities } from '../data/cities'
import { useFormat } from '../hooks/useFormat'
import { useCafeData } from '../context/CafeDataContext'
import { defaultFilters, type CafeFilters, type CafeWithDistance, type SortOption } from '../types/cafe'
import { toKilometers } from '../utils/format'

const radiusOptions = [1, 3, 5, 10]

export default function ExplorePage() {
  const { t } = useTranslation()
  const format = useFormat()
  const { distanceUnit } = usePreferences()
  const [searchParams] = useSearchParams()
  const { location, isUsingCurrentLocation, locating, locationError, requestLocation, selectCity } = useLocation()
  // The radius is kept in the visitor's unit and converted when searching.
  const [filters, setFilters] = useState<CafeFilters>(() => ({ ...defaultFilters, query: searchParams.get('q') ?? '', sortBy: searchParams.get('sort') === 'nearest' ? 'nearest' : 'popular' }))
  const { searchCafes, loading } = useCafeData()
  const [selectedId, setSelectedId] = useState<string>()
  const [view, setView] = useState<'list' | 'map'>('list')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const cafes: CafeWithDistance[] = useMemo(() => searchCafes({ ...filters, radius: filters.radius === 'all' ? 'all' : toKilometers(filters.radius, distanceUnit) }, location), [searchCafes, filters, distanceUnit, location])

  const updateFilter = <Key extends keyof CafeFilters>(key: Key, value: CafeFilters[Key]) => setFilters((current) => ({ ...current, [key]: value }))
  const clearFilters = () => setFilters({ ...defaultFilters })
  const hasFilters = filters.query !== '' || filters.cityId !== 'all' || filters.radius !== 'all' || filters.minRating !== 0 || filters.openNow || filters.sortBy !== 'popular'
  const isFarFromDemoData = isUsingCurrentLocation && isFarFromCities(location)

  const locate = async () => {
    const success = await requestLocation()
    if (success) setFilters((current) => ({ ...current, sortBy: 'nearest' }))
  }

  return (
    <div className="page-shell py-8 sm:py-12">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div><DemoBadge /><h1 className="mt-4 font-display text-4xl font-bold sm:text-5xl">{t('explore.title')}</h1><p className="mt-3 max-w-2xl text-coffee-600">{t('explore.description')}</p></div>
        <button type="button" onClick={locate} disabled={locating} className="focus-ring inline-flex w-fit items-center gap-2 rounded-xl bg-coffee-950 px-5 py-3 text-sm font-bold text-white hover:bg-coffee-800 disabled:opacity-60"><LocateFixed className={`h-4 w-4 ${locating ? 'animate-spin' : ''}`} />{locating ? t('location.locating') : t('location.useMine')}</button>
      </div>
      {locationError && <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800" role="status">{t(`location.${locationError}`)}</p>}

      <div className="mt-8 flex flex-col gap-4">
        <div className="flex gap-3">
          <label className="card-surface flex h-14 min-w-0 flex-1 items-center gap-3 px-4"><Search className="h-5 w-5 shrink-0 text-coffee-500" /><span className="sr-only">{t('explore.searchLabel')}</span><input value={filters.query} onChange={(event) => updateFilter('query', event.target.value)} placeholder={t('explore.searchPlaceholder')} className="focus-ring min-w-0 flex-1 bg-transparent text-sm outline-none" /></label>
          <button type="button" onClick={() => setFiltersOpen((open) => !open)} aria-expanded={filtersOpen} aria-label={t('explore.filters')} className="focus-ring inline-flex items-center gap-2 rounded-2xl border border-coffee-200 bg-white px-4 text-sm font-bold lg:hidden"><SlidersHorizontal className="h-5 w-5" /><span className="hidden sm:inline">{t('explore.filters')}</span><ChevronDown className={`h-4 w-4 transition ${filtersOpen ? 'rotate-180' : ''}`} /></button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[290px_minmax(0,1fr)]">
          <aside className={`${filtersOpen ? 'block' : 'hidden'} h-fit rounded-[1.5rem] border border-coffee-100 bg-white p-5 lg:sticky lg:top-24 lg:block`}>
            <div className="flex items-center justify-between"><h2 className="flex items-center gap-2 font-bold"><SlidersHorizontal className="h-4 w-4" />{t('explore.filters')}</h2>{hasFilters && <button type="button" onClick={clearFilters} className="focus-ring flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold text-coffee-600 hover:bg-coffee-100"><RotateCcw className="h-3.5 w-3.5" />{t('explore.clear')}</button>}</div>
            <div className="mt-6 space-y-6">
              <FilterSelect label={t('explore.city')} value={filters.cityId} onChange={(value) => updateFilter('cityId', value)} options={[{ value: 'all', label: t('common.allCities') }, ...cities.map(({ id }) => ({ value: id, label: format.city(id) }))]} />
              <FilterSelect label={t('explore.radius')} value={String(filters.radius)} onChange={(value) => updateFilter('radius', value === 'all' ? 'all' : Number(value))} options={[{ value: 'all', label: t('explore.anyDistance') }, ...radiusOptions.map((radius) => ({ value: String(radius), label: t('explore.within', { distance: format.radius(radius) }) }))]} />
              <FilterSelect label={t('explore.rating')} value={String(filters.minRating)} onChange={(value) => updateFilter('minRating', Number(value) as 0 | 4 | 4.5)} options={[{ value: '0', label: t('explore.anyRating') }, { value: '4', label: t('explore.ratingFrom', { rating: format.rating(4) }) }, { value: '4.5', label: t('explore.ratingFrom', { rating: format.rating(4.5) }) }]} />
              <FilterSelect label={t('explore.sort')} value={filters.sortBy} onChange={(value) => updateFilter('sortBy', value as SortOption)} options={[{ value: 'popular', label: t('explore.sortPopular') }, { value: 'rating', label: t('explore.sortRating') }, { value: 'nearest', label: t('explore.sortNearest') }]} />
              <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl bg-coffee-50 px-3 py-3 text-sm font-semibold"><span>{t('explore.openOnly')}</span><input type="checkbox" checked={filters.openNow} onChange={(event) => updateFilter('openNow', event.target.checked)} className="h-5 w-5 accent-coffee-700" /></label>
            </div>
          </aside>

          <div className="min-w-0">
            <div className="mb-4 flex items-center justify-between gap-4"><p className="text-sm font-semibold" role="status">{loading ? t('explore.loading') : t('explore.results', { count: cafes.length })}</p><div className="flex rounded-xl bg-coffee-100 p-1"><button type="button" onClick={() => setView('list')} aria-pressed={view === 'list'} className={`focus-ring flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold ${view === 'list' ? 'bg-white shadow-sm' : 'text-coffee-600'}`}><List className="h-4 w-4" />{t('explore.list')}</button><button type="button" onClick={() => setView('map')} aria-pressed={view === 'map'} className={`focus-ring flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold ${view === 'map' ? 'bg-white shadow-sm' : 'text-coffee-600'}`}><Map className="h-4 w-4" />{t('explore.map')}</button></div></div>
            {loading ? <LoadingCards count={4} /> : isFarFromDemoData ? <EmptyState title={t('explore.farTitle')} description={t('explore.farDescription')} action={<div className="flex flex-wrap justify-center gap-2">{cities.map(({ id }) => <button type="button" key={id} onClick={() => { selectCity(id); setFilters((current) => ({ ...current, cityId: id, radius: 'all' })) }} className="focus-ring rounded-xl bg-coffee-950 px-4 py-2.5 text-sm font-bold text-white">{format.city(id)}</button>)}</div>} /> : cafes.length === 0 ? <EmptyState title={filters.radius !== 'all' ? t('explore.emptyRadiusTitle') : t('explore.emptyTitle')} description={filters.radius !== 'all' ? t('explore.emptyRadiusDescription') : t('explore.emptyDescription')} action={<button type="button" onClick={clearFilters} className="focus-ring rounded-xl bg-coffee-950 px-5 py-3 text-sm font-bold text-white">{t('explore.clearFilters')}</button>} /> : view === 'map' ? <CoffeeMap cafes={cafes} userLocation={location} selectedId={selectedId} className="h-[65vh] min-h-[520px]" /> : <div className="grid gap-5 xl:grid-cols-2">{cafes.map((cafe) => <CafeCard key={cafe.id} cafe={cafe} selected={selectedId === cafe.id} onSelect={() => setSelectedId(cafe.id)} />)}</div>}
          </div>
        </div>
      </div>
    </div>
  )
}

function FilterSelect({ label, value, options, onChange }: { label: string; value: string; options: Array<{ value: string; label: string }>; onChange: (value: string) => void }) {
  return <label className="block text-sm font-bold">{label}<span className="relative mt-2 block"><select value={value} onChange={(event) => onChange(event.target.value)} className="focus-ring h-11 w-full appearance-none rounded-xl border border-coffee-200 bg-white px-3 pe-9 text-sm font-medium"><>{options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</></select><ChevronDown className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-coffee-500" /></span></label>
}
