import { ChevronDown, List, LocateFixed, Map, RotateCcw, Search, SlidersHorizontal } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import CafeCard from '../components/CafeCard'
import CoffeeMap from '../components/CoffeeMap'
import DemoBadge from '../components/DemoBadge'
import { EmptyState, ErrorState, LoadingCards } from '../components/States'
import { isFarFromDemoCities, useLocation } from '../context/LocationContext'
import { useCafeData } from '../context/CafeDataContext'
import { defaultFilters, type CafeFilters, type CafeWithDistance, type City, type RadiusOption, type SortOption } from '../types/cafe'

const cities: Array<City | 'all'> = ['all', 'Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng']

export default function ExplorePage() {
  const [searchParams] = useSearchParams()
  const { location, isUsingCurrentLocation, locating, locationError, requestLocation, selectDemoCity } = useLocation()
  const [filters, setFilters] = useState<CafeFilters>(() => ({ ...defaultFilters, query: searchParams.get('q') ?? '', sortBy: searchParams.get('sort') === 'nearest' ? 'nearest' : 'popular' }))
  const { searchCafes, loading } = useCafeData()
  const [selectedId, setSelectedId] = useState<string>()
  const [view, setView] = useState<'list' | 'map'>('list')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const error: string | undefined = undefined
  const cafes: CafeWithDistance[] = useMemo(() => searchCafes(filters, location), [searchCafes, filters, location])

  const updateFilter = <Key extends keyof CafeFilters>(key: Key, value: CafeFilters[Key]) => setFilters((current) => ({ ...current, [key]: value }))
  const clearFilters = () => setFilters({ ...defaultFilters })
  const hasFilters = filters.query !== '' || filters.city !== 'all' || filters.radius !== 'all' || filters.minRating !== 0 || filters.openNow || filters.sortBy !== 'popular'
  const isFarFromDemoData = isUsingCurrentLocation && location !== undefined && isFarFromDemoCities(location)

  const locate = async () => {
    const success = await requestLocation()
    if (success) setFilters((current) => ({ ...current, sortBy: 'nearest' }))
  }

  return (
    <div className="page-shell py-8 sm:py-12">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div><DemoBadge /><h1 className="mt-4 font-display text-4xl font-bold sm:text-5xl">Tìm một góc hợp gu</h1><p className="mt-3 max-w-2xl text-coffee-600">Kết hợp tìm kiếm, khoảng cách, đánh giá và tiện ích thời gian thực trên cùng bộ dữ liệu minh họa.</p></div>
        <button type="button" onClick={locate} disabled={locating} className="focus-ring inline-flex w-fit items-center gap-2 rounded-xl bg-coffee-950 px-5 py-3 text-sm font-bold text-white hover:bg-coffee-800 disabled:opacity-60"><LocateFixed className={`h-4 w-4 ${locating ? 'animate-spin' : ''}`} />{locating ? 'Đang định vị...' : 'Dùng vị trí của tôi'}</button>
      </div>
      {locationError && <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800" role="status">{locationError}</p>}

      <div className="mt-8 flex flex-col gap-4">
        <div className="flex gap-3">
          <label className="card-surface flex h-14 min-w-0 flex-1 items-center gap-3 px-4"><Search className="h-5 w-5 shrink-0 text-coffee-500" /><span className="sr-only">Tìm tên quán hoặc khu vực</span><input value={filters.query} onChange={(event) => updateFilter('query', event.target.value)} placeholder="Tìm tên quán, quận, thành phố..." className="focus-ring min-w-0 flex-1 bg-transparent text-sm outline-none" /></label>
          <button type="button" onClick={() => setFiltersOpen((open) => !open)} className="focus-ring inline-flex items-center gap-2 rounded-2xl border border-coffee-200 bg-white px-4 text-sm font-bold lg:hidden"><SlidersHorizontal className="h-5 w-5" /><span className="hidden sm:inline">Bộ lọc</span><ChevronDown className={`h-4 w-4 transition ${filtersOpen ? 'rotate-180' : ''}`} /></button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[290px_minmax(0,1fr)]">
          <aside className={`${filtersOpen ? 'block' : 'hidden'} h-fit rounded-[1.5rem] border border-coffee-100 bg-white p-5 lg:sticky lg:top-24 lg:block`}>
            <div className="flex items-center justify-between"><h2 className="flex items-center gap-2 font-bold"><SlidersHorizontal className="h-4 w-4" />Bộ lọc</h2>{hasFilters && <button type="button" onClick={clearFilters} className="focus-ring flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold text-coffee-600 hover:bg-coffee-100"><RotateCcw className="h-3.5 w-3.5" />Xóa</button>}</div>
            <div className="mt-6 space-y-6">
              <FilterSelect label="Khu vực" value={filters.city} onChange={(value) => updateFilter('city', value as City | 'all')} options={cities.map((city) => ({ value: city, label: city === 'all' ? 'Tất cả thành phố' : city }))} />
              <FilterSelect label="Bán kính" value={String(filters.radius)} onChange={(value) => updateFilter('radius', value === 'all' ? 'all' : Number(value) as RadiusOption)} options={['all', '1', '3', '5', '10'].map((radius) => ({ value: radius, label: radius === 'all' ? 'Tất cả khoảng cách' : `Trong ${radius} km` }))} />
              <FilterSelect label="Đánh giá" value={String(filters.minRating)} onChange={(value) => updateFilter('minRating', Number(value) as 0 | 4 | 4.5)} options={[{ value: '0', label: 'Tất cả đánh giá' }, { value: '4', label: 'Từ 4.0 sao' }, { value: '4.5', label: 'Từ 4.5 sao' }]} />
              <FilterSelect label="Sắp xếp" value={filters.sortBy} onChange={(value) => updateFilter('sortBy', value as SortOption)} options={[{ value: 'popular', label: 'Phổ biến nhất' }, { value: 'rating', label: 'Đánh giá tốt nhất' }, { value: 'nearest', label: 'Gần nhất' }]} />
              <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl bg-coffee-50 px-3 py-3 text-sm font-semibold"><span>Chỉ quán đang mở</span><input type="checkbox" checked={filters.openNow} onChange={(event) => updateFilter('openNow', event.target.checked)} className="h-5 w-5 accent-coffee-700" /></label>
            </div>
          </aside>

          <div className="min-w-0">
            <div className="mb-4 flex items-center justify-between gap-4"><p className="text-sm text-coffee-600"><strong className="text-coffee-950">{loading ? '…' : cafes.length}</strong> kết quả được tìm thấy</p><div className="flex rounded-xl bg-coffee-100 p-1"><button type="button" onClick={() => setView('list')} className={`focus-ring flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold ${view === 'list' ? 'bg-white shadow-sm' : 'text-coffee-600'}`}><List className="h-4 w-4" />Danh sách</button><button type="button" onClick={() => setView('map')} className={`focus-ring flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold ${view === 'map' ? 'bg-white shadow-sm' : 'text-coffee-600'}`}><Map className="h-4 w-4" />Bản đồ</button></div></div>
            {loading ? <LoadingCards count={4} /> : error ? <ErrorState message={error} /> : isFarFromDemoData ? <EmptyState title="Bạn đang ở xa các khu vực demo" description="Coffee Finder V1.0 chỉ có dữ liệu minh họa tại Hà Nội, TP. Hồ Chí Minh và Đà Nẵng. Hãy chọn một thành phố để tiếp tục khám phá." action={<div className="flex flex-wrap justify-center gap-2">{(['Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng'] as City[]).map((city) => <button type="button" key={city} onClick={() => { selectDemoCity(city); setFilters((current) => ({ ...current, city, radius: 'all' })) }} className="focus-ring rounded-xl bg-coffee-950 px-4 py-2.5 text-sm font-bold text-white">{city}</button>)}</div>} /> : cafes.length === 0 ? <EmptyState title={filters.radius !== 'all' ? 'Không có quán demo trong bán kính này' : 'Chưa tìm thấy quán phù hợp'} description={filters.radius !== 'all' ? 'Bạn có thể tăng bán kính, xóa bộ lọc hoặc chọn một trong ba thành phố demo.' : 'Thử tìm bằng tên khác, giảm mức đánh giá hoặc xóa các bộ lọc hiện tại.'} action={<button type="button" onClick={clearFilters} className="focus-ring rounded-xl bg-coffee-950 px-5 py-3 text-sm font-bold text-white">Xóa bộ lọc</button>} /> : view === 'map' ? <CoffeeMap cafes={cafes} userLocation={location} selectedId={selectedId} className="h-[65vh] min-h-[520px]" /> : <div className="grid gap-5 xl:grid-cols-2">{cafes.map((cafe) => <CafeCard key={cafe.id} cafe={cafe} selected={selectedId === cafe.id} onSelect={() => setSelectedId(cafe.id)} />)}</div>}
          </div>
        </div>
      </div>
    </div>
  )
}

function FilterSelect({ label, value, options, onChange }: { label: string; value: string; options: Array<{ value: string; label: string }>; onChange: (value: string) => void }) {
  return <label className="block text-sm font-bold">{label}<span className="relative mt-2 block"><select value={value} onChange={(event) => onChange(event.target.value)} className="focus-ring h-11 w-full appearance-none rounded-xl border border-coffee-200 bg-white px-3 pr-9 text-sm font-medium"><>{options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</></select><ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-coffee-500" /></span></label>
}
