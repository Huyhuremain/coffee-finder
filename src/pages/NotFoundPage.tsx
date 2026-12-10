import { Coffee } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return <div className="page-shell flex min-h-[60vh] flex-col items-center justify-center py-16 text-center"><span className="grid h-16 w-16 place-items-center rounded-2xl bg-coffee-100 text-coffee-700"><Coffee className="h-8 w-8" /></span><p className="eyebrow mt-6">404</p><h1 className="mt-2 font-display text-4xl font-bold">Trang này không có trong menu</h1><p className="mt-3 max-w-md text-coffee-600">Có lẽ đường dẫn đã thay đổi. Hãy quay lại danh sách để tiếp tục tìm một góc cà phê phù hợp.</p><Link to="/" className="focus-ring mt-7 rounded-xl bg-coffee-950 px-5 py-3 text-sm font-bold text-white">Về trang chủ</Link></div>
}
