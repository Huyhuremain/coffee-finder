import { HeartOff, RotateCcw, Store } from 'lucide-react'
import { useCafeData } from '../../context/CafeDataContext'
import { useFavorites } from '../../context/FavoritesContext'
import { useToast } from '../../context/ToastContext'
import { useWebsiteConfig } from '../../context/WebsiteConfigContext'

export default function AdminSettingsPage() {
  const { resetCafes } = useCafeData(); const { resetConfig } = useWebsiteConfig(); const { clearFavorites } = useFavorites(); const { showToast } = useToast()
  const run = async (message: string, action: () => void | Promise<void>, success: string) => { if (!window.confirm(message)) return; try { await action(); showToast(success, 'success') } catch { showToast('Không thể hoàn tất vì LocalStorage không khả dụng.') } }
  return <div><p className="eyebrow">Cài đặt Demo</p><h1 className="mt-2 font-display text-4xl font-bold">Khôi phục dữ liệu</h1><p className="mt-2 max-w-2xl text-coffee-600">Mỗi thao tác chỉ ảnh hưởng đúng nhóm dữ liệu được mô tả và chỉ trong trình duyệt hiện tại.</p><div className="mt-8 grid gap-5 lg:grid-cols-3"><Action icon={<Store />} title="Reset danh sách quán" description="Khôi phục toàn bộ quán về Mock Data gốc. Favorites không còn hợp lệ sẽ tự được loại bỏ." button="Khôi phục quán" onClick={() => run('Khôi phục danh sách quán về dữ liệu gốc?', resetCafes, 'Đã khôi phục danh sách quán')} /><Action icon={<RotateCcw />} title="Reset Website" description="Khôi phục tên, Hero, các section, Footer và theme mặc định. Không ảnh hưởng dữ liệu quán." button="Khôi phục Website" onClick={() => run('Khôi phục toàn bộ cấu hình Website về mặc định?', resetConfig, 'Đã khôi phục cấu hình Website')} /><Action icon={<HeartOff />} title="Xóa Favorites" description="Xóa danh sách yêu thích trong trình duyệt. Không xóa bất kỳ quán nào." button="Xóa Favorites" danger onClick={() => run('Xóa toàn bộ danh sách yêu thích?', clearFavorites, 'Đã xóa Favorites')} /></div><div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-900"><strong>Giới hạn Admin Demo:</strong> không có đăng nhập hoặc bảo mật phía máy chủ. Dữ liệu có thể mất khi xóa dữ liệu trình duyệt và không đồng bộ sang thiết bị hay tab đang mở khác.</div></div>
}

function Action({ icon, title, description, button, danger, onClick }: { icon: React.ReactNode; title: string; description: string; button: string; danger?: boolean; onClick: () => void }) {
  return <section className="card-surface flex flex-col p-6"><span className="grid h-11 w-11 place-items-center rounded-xl bg-coffee-100 text-coffee-700">{icon}</span><h2 className="mt-5 font-display text-xl font-bold">{title}</h2><p className="mt-2 flex-1 text-sm leading-6 text-coffee-600">{description}</p><button type="button" onClick={onClick} className={`focus-ring mt-6 rounded-xl px-4 py-3 text-sm font-bold text-white ${danger ? 'bg-red-600' : 'bg-coffee-950'}`}>{button}</button></section>
}
