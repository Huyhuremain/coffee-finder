import { Heart, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import CafeCard from '../components/CafeCard'
import DemoBadge from '../components/DemoBadge'
import { EmptyState, LoadingCards } from '../components/States'
import { useFavorites } from '../context/FavoritesContext'
import { useLocation } from '../context/LocationContext'
import { useCafeData } from '../context/CafeDataContext'
import type { CafeWithDistance } from '../types/cafe'
import { haversineDistance } from '../utils/distance'
import { normalizeText } from '../utils/text'

export default function FavoritesPage() {
  const { favoriteIds } = useFavorites()
  const { location } = useLocation()
  const { cafes: allCafes, loading } = useCafeData()
  const [query, setQuery] = useState('')
  const cafes: CafeWithDistance[] = useMemo(() => allCafes.filter((cafe) => favoriteIds.includes(cafe.id)).map((cafe) => ({ ...cafe, distance: location ? haversineDistance(location, { latitude: cafe.latitude, longitude: cafe.longitude }) : undefined })), [allCafes, favoriteIds, location])

  const normalizedQuery = normalizeText(query)
  const filtered = cafes.filter((cafe) => normalizeText(`${cafe.name} ${cafe.district} ${cafe.city}`).includes(normalizedQuery))

  return <div className="page-shell py-8 sm:py-12"><DemoBadge /><div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div><p className="eyebrow flex items-center gap-2"><Heart className="h-4 w-4" />Bộ sưu tập của bạn</p><h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">Những nơi muốn ghé</h1><p className="mt-3 max-w-xl text-coffee-600">Danh sách được lưu ngay trong trình duyệt này và đồng bộ với biểu tượng trái tim ở mọi trang.</p></div>{cafes.length > 0 && <label className="card-surface flex h-12 w-full items-center gap-3 px-4 sm:w-72"><Search className="h-4 w-4 text-coffee-500" /><span className="sr-only">Tìm trong yêu thích</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Tìm trong yêu thích..." className="focus-ring min-w-0 flex-1 bg-transparent text-sm outline-none" /></label>}</div><div className="mt-9">{loading ? <LoadingCards /> : favoriteIds.length === 0 ? <EmptyState title="Chưa có quán yêu thích" description="Nhấn biểu tượng trái tim trên bất kỳ quán nào để lưu lại. Danh sách vẫn còn khi bạn tải lại trang." action={<Link to="/explore" className="focus-ring inline-flex rounded-xl bg-coffee-950 px-5 py-3 text-sm font-bold text-white">Khám phá quán</Link>} /> : filtered.length === 0 ? <EmptyState title="Không tìm thấy trong yêu thích" description="Thử một tên quán hoặc khu vực khác." /> : <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((cafe) => <CafeCard key={cafe.id} cafe={cafe} />)}</div>}</div></div>
}
