export default function DemoBadge({ className = '' }: { className?: string }) {
  return <span className={`inline-flex items-center rounded-full border border-coffee-200 bg-cream/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-coffee-700 ${className}`}>Dữ liệu minh họa</span>
}
