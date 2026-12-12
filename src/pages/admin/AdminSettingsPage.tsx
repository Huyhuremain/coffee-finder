import { HeartOff, RotateCcw, Store } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useCafeData } from '../../context/CafeDataContext'
import { useFavorites } from '../../context/FavoritesContext'
import { useToast } from '../../context/ToastContext'
import { useWebsiteConfig } from '../../context/WebsiteConfigContext'

export default function AdminSettingsPage() {
  const { t } = useTranslation()
  const { resetCafes } = useCafeData(); const { resetConfig } = useWebsiteConfig(); const { clearFavorites } = useFavorites(); const { showToast } = useToast()
  const run = async (message: string, action: () => void | Promise<void>, success: string) => { if (!window.confirm(message)) return; try { await action(); showToast(success, 'success') } catch { showToast(t('admin.settings.failed')) } }
  return <div><p className="eyebrow">{t('admin.settings.nav')}</p><h1 className="mt-2 font-display text-4xl font-bold">{t('admin.settings.title')}</h1><p className="mt-2 max-w-2xl text-coffee-600">{t('admin.settings.description')}</p><div className="mt-8 grid gap-5 lg:grid-cols-3"><Action icon={<Store />} title={t('admin.settings.cafesTitle')} description={t('admin.settings.cafesDescription')} button={t('admin.settings.cafesButton')} onClick={() => run(t('admin.settings.cafesConfirm'), resetCafes, t('admin.settings.cafesDone'))} /><Action icon={<RotateCcw />} title={t('admin.settings.siteTitle')} description={t('admin.settings.siteDescription')} button={t('admin.settings.siteButton')} onClick={() => run(t('admin.settings.siteConfirm'), resetConfig, t('admin.settings.siteDone'))} /><Action icon={<HeartOff />} title={t('admin.settings.favoritesTitle')} description={t('admin.settings.favoritesDescription')} button={t('admin.settings.favoritesButton')} danger onClick={() => run(t('admin.settings.favoritesConfirm'), clearFavorites, t('admin.settings.favoritesDone'))} /></div><div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-900"><strong>{t('admin.settings.limitsTitle')}</strong> {t('admin.settings.limits')}</div></div>
}

function Action({ icon, title, description, button, danger, onClick }: { icon: React.ReactNode; title: string; description: string; button: string; danger?: boolean; onClick: () => void }) {
  return <section className="card-surface flex flex-col p-6"><span className="grid h-11 w-11 place-items-center rounded-xl bg-coffee-100 text-coffee-700">{icon}</span><h2 className="mt-5 font-display text-xl font-bold">{title}</h2><p className="mt-2 flex-1 text-sm leading-6 text-coffee-600">{description}</p><button type="button" onClick={onClick} className={`focus-ring mt-6 rounded-xl px-4 py-3 text-sm font-bold text-white ${danger ? 'bg-red-600' : 'bg-coffee-950'}`}>{button}</button></section>
}
