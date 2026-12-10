import { Coffee, ExternalLink, LayoutDashboard, MapPinned, Menu, Settings, SlidersHorizontal, X } from 'lucide-react'
import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'

const items = [
  { to: '/admin', label: 'Tổng quan', icon: LayoutDashboard, end: true },
  { to: '/admin/cafes', label: 'Quản lý quán', icon: MapPinned },
  { to: '/admin/editor', label: 'Chỉnh sửa Website', icon: SlidersHorizontal },
  { to: '/admin/settings', label: 'Cài đặt Demo', icon: Settings },
]

export default function AdminLayout() {
  const [open, setOpen] = useState(false)
  return <div className="min-h-screen bg-stone-50 text-coffee-950">
    <header className="sticky top-0 z-[900] flex h-16 items-center justify-between border-b border-coffee-100 bg-white px-4 lg:hidden">
      <NavLink to="/admin" className="flex items-center gap-2 font-display text-lg font-bold"><Coffee className="h-5 w-5" />Quản trị Coffee Finder</NavLink>
      <button type="button" onClick={() => setOpen((value) => !value)} className="focus-ring rounded-xl p-2" aria-label="Mở menu quản trị">{open ? <X /> : <Menu />}</button>
    </header>
    <aside className={`${open ? 'flex' : 'hidden'} fixed inset-y-0 left-0 z-[850] w-72 flex-col border-r border-coffee-100 bg-coffee-950 p-5 text-white lg:flex`}>
      <NavLink to="/admin" className="flex items-center gap-3 px-2 py-3 font-display text-xl font-bold"><span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10"><Coffee /></span>Quản trị Demo</NavLink>
      <p className="mt-5 rounded-xl border border-white/15 bg-white/5 p-3 text-xs leading-5 text-coffee-200">Chế độ quản trị demo. Thay đổi chỉ được lưu trong trình duyệt hiện tại.</p>
      <nav className="mt-6 grid gap-1" aria-label="Quản trị">
        {items.map(({ to, label, icon: Icon, end }) => <NavLink key={to} to={to} end={end} onClick={() => setOpen(false)} className={({ isActive }) => `focus-ring flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold ${isActive ? 'bg-white text-coffee-950' : 'text-coffee-100 hover:bg-white/10'}`}><Icon className="h-5 w-5" />{label}</NavLink>)}
      </nav>
      <NavLink to="/" className="focus-ring mt-auto flex items-center gap-2 rounded-xl border border-white/20 px-4 py-3 text-sm font-semibold hover:bg-white/10"><ExternalLink className="h-4 w-4" />Xem website</NavLink>
    </aside>
    {open && <button type="button" className="fixed inset-0 z-[800] bg-black/40 lg:hidden" onClick={() => setOpen(false)} aria-label="Đóng menu" />}
    <main className="min-h-screen lg:pl-72"><div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10 lg:py-10"><Outlet /></div></main>
  </div>
}
