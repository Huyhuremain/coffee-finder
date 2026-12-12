import { Coffee, ExternalLink, LayoutDashboard, MapPinned, Menu, Settings, SlidersHorizontal, X } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { NavLink, Outlet } from 'react-router-dom'
import { LanguageSelect } from '../PreferenceControls'

const items = [
  { to: '/admin', label: 'admin.dashboard.nav', icon: LayoutDashboard, end: true },
  { to: '/admin/cafes', label: 'admin.cafes.nav', icon: MapPinned, end: false },
  { to: '/admin/editor', label: 'admin.editor.nav', icon: SlidersHorizontal, end: false },
  { to: '/admin/settings', label: 'admin.settings.nav', icon: Settings, end: false },
] as const

export default function AdminLayout() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  return <div className="min-h-screen bg-stone-50 text-coffee-950">
    <header className="sticky top-0 z-[900] flex h-16 items-center justify-between border-b border-coffee-100 bg-white px-4 lg:hidden">
      <NavLink to="/admin" className="flex items-center gap-2 font-display text-lg font-bold"><Coffee className="h-5 w-5" />{t('admin.brand')}</NavLink>
      <button type="button" onClick={() => setOpen((value) => !value)} className="focus-ring rounded-xl p-2" aria-expanded={open} aria-label={t('admin.menu')}>{open ? <X /> : <Menu />}</button>
    </header>
    <aside className={`${open ? 'flex' : 'hidden'} fixed inset-y-0 start-0 z-[850] w-72 flex-col border-e border-coffee-100 bg-coffee-950 p-5 text-white lg:flex`}>
      <NavLink to="/admin" className="flex items-center gap-3 px-2 py-3 font-display text-xl font-bold"><span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10"><Coffee /></span>{t('admin.demo')}</NavLink>
      <p className="mt-5 rounded-xl border border-white/15 bg-white/5 p-3 text-xs leading-5 text-coffee-200">{t('admin.demoNote')}</p>
      <div className="mt-4"><LanguageSelect /></div>
      <nav className="mt-6 grid gap-1" aria-label={t('admin.nav')}>
        {items.map(({ to, label, icon: Icon, end }) => <NavLink key={to} to={to} end={end} onClick={() => setOpen(false)} className={({ isActive }) => `focus-ring flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold ${isActive ? 'bg-white text-coffee-950' : 'text-coffee-100 hover:bg-white/10'}`}><Icon className="h-5 w-5" />{t(label)}</NavLink>)}
      </nav>
      <NavLink to="/" className="focus-ring mt-auto flex items-center gap-2 rounded-xl border border-white/20 px-4 py-3 text-sm font-semibold hover:bg-white/10"><ExternalLink className="h-4 w-4" />{t('admin.viewSite')}</NavLink>
    </aside>
    {open && <button type="button" className="fixed inset-0 z-[800] bg-black/40 lg:hidden" onClick={() => setOpen(false)} aria-label={t('admin.closeMenu')} />}
    <main className="min-h-screen lg:ps-72"><div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10 lg:py-10"><Outlet /></div></main>
  </div>
}
