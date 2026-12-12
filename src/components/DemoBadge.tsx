import { useTranslation } from 'react-i18next'

export default function DemoBadge({ className = '', dark = false }: { className?: string; dark?: boolean }) {
  const { t } = useTranslation()
  const colors = dark ? 'border-coffee-600 bg-coffee-950/80 text-coffee-100' : 'border-coffee-200 bg-cream/95 text-coffee-700'
  return <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${colors} ${className}`}>{t('common.sampleData')}</span>
}
