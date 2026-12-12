import { Coffee, SearchX } from 'lucide-react'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

export function LoadingCards({ count = 3 }: { count?: number }) {
  return <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: count }, (_, index) => <div key={index} className="overflow-hidden rounded-[1.5rem] border border-coffee-100 bg-white"><div className="aspect-[4/3] animate-pulse bg-coffee-100" /><div className="space-y-3 p-5"><div className="h-6 w-2/3 animate-pulse rounded bg-coffee-100" /><div className="h-4 w-full animate-pulse rounded bg-coffee-100" /><div className="h-10 w-32 animate-pulse rounded-xl bg-coffee-100" /></div></div>)}</div>
}

export function EmptyState({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return <div className="card-surface flex flex-col items-center px-6 py-14 text-center"><span className="grid h-14 w-14 place-items-center rounded-2xl bg-coffee-100 text-coffee-700"><SearchX className="h-7 w-7" /></span><h2 className="mt-5 font-display text-2xl font-bold">{title}</h2><p className="mt-2 max-w-lg text-sm leading-6 text-coffee-600">{description}</p>{action && <div className="mt-6">{action}</div>}</div>
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  const { t } = useTranslation()
  return <div className="card-surface flex flex-col items-center px-6 py-14 text-center"><Coffee className="h-10 w-10 text-coffee-500" /><h2 className="mt-4 font-display text-2xl font-bold">{t('common.errorTitle')}</h2><p className="mt-2 text-sm text-coffee-600">{message}</p>{onRetry && <button type="button" onClick={onRetry} className="focus-ring mt-5 rounded-xl bg-coffee-950 px-4 py-2.5 text-sm font-bold text-white">{t('common.retry')}</button>}</div>
}
