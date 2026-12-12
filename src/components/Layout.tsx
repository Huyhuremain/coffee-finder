import { Coffee, Compass, Heart, Home, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { NavLink, Outlet } from 'react-router-dom'
import { DistanceUnitSelect, LanguageSelect } from './PreferenceControls'
import { useFavorites } from '../context/FavoritesContext'
import { useWebsiteConfig } from '../context/WebsiteConfigContext'

const navItems = [
  { to: '/', label: 'nav.home', icon: Home, end: true },
  { to: '/explore', label: 'nav.explore', icon: Compass, end: false },
  { to: '/favorites', label: 'nav.favorites', icon: Heart, end: false },
] as const

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { favoriteIds } = useFavorites()
  const { t } = useTranslation()
  const { config } = useWebsiteConfig()

  return (
    <div className="min-h-screen bg-cream" data-theme={config.theme}>
      <a href="#main-content" className="focus-ring fixed start-4 top-3 z-[1001] -translate-y-20 rounded-xl bg-coffee-950 px-4 py-2 text-sm text-white focus:translate-y-0">{t('nav.skip')}</a>
      <header className="sticky top-0 z-[900] border-b border-coffee-100/80 bg-cream/90 backdrop-blur-xl">
        <div className="page-shell flex h-[72px] items-center justify-between">
          <NavLink to="/" className="focus-ring flex items-center gap-3 rounded-xl" aria-label={t('nav.homeLabel', { site: config.siteName })}>
            <span className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-2xl bg-coffee-950 text-cream"><Coffee className="h-5 w-5" />{config.logoUrl && <img src={config.logoUrl} alt="" className="absolute inset-0 h-full w-full object-cover" onError={(event) => { event.currentTarget.style.display = 'none' }} />}</span>
            <span className="font-display text-xl font-bold">{config.siteName}</span>
          </NavLink>
          <nav className="hidden items-center gap-1 md:flex" aria-label={t('nav.main')}>
            {navItems.map(({ to, label, icon: Icon, end }) => (
              <NavLink key={to} to={to} end={end} className={({ isActive }) => `focus-ring flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${isActive ? 'bg-coffee-950 text-white' : 'text-coffee-700 hover:bg-coffee-100'}`}>
                <Icon className="h-4 w-4" />{t(label)}
                {to === '/favorites' && favoriteIds.length > 0 && <span className="rounded-full bg-coffee-100 px-2 py-0.5 text-xs text-coffee-800">{favoriteIds.length}</span>}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2"><LanguageSelect />
          <button type="button" onClick={() => setMenuOpen((open) => !open)} className="focus-ring rounded-xl p-2.5 hover:bg-coffee-100 md:hidden" aria-expanded={menuOpen} aria-label={t('nav.menu')}>
            {menuOpen ? <X /> : <Menu />}
          </button></div>
        </div>
        {menuOpen && (
          <nav className="page-shell grid gap-1 border-t border-coffee-100 py-3 md:hidden" aria-label={t('nav.mobile')}>
            {navItems.map(({ to, label, icon: Icon, end }) => (
              <NavLink key={to} to={to} end={end} onClick={() => setMenuOpen(false)} className={({ isActive }) => `focus-ring flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold ${isActive ? 'bg-coffee-950 text-white' : 'hover:bg-coffee-100'}`}>
                <Icon className="h-5 w-5" />{t(label)}{to === '/favorites' && favoriteIds.length > 0 ? ` (${favoriteIds.length})` : ''}
              </NavLink>
            ))}
          </nav>
        )}
      </header>
      <main id="main-content"><Outlet /></main>
      <footer className="mt-20 border-t border-coffee-200 bg-coffee-950 py-10 text-coffee-100">
        <div className="page-shell flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div><div className="flex items-center gap-2 font-display text-xl font-bold"><Coffee className="h-5 w-5" />{config.siteName}</div><p className="mt-2 max-w-md text-sm text-coffee-300">{config.footer.description || t('footer.description')}</p></div>
          <div className="flex flex-wrap items-center gap-4"><DistanceUnitSelect /><NavLink to="/explore" className="focus-ring w-fit rounded-xl border border-coffee-700 px-4 py-2 text-sm font-semibold hover:bg-coffee-800">{config.footer.ctaLabel || t('footer.cta')}</NavLink></div>
        </div>
      </footer>
    </div>
  )
}
