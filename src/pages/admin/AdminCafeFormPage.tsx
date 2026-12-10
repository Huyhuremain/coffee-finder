import { ArrowLeft } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import CafeForm from '../../components/admin/CafeForm'
import { useCafeData } from '../../context/CafeDataContext'
import { useToast } from '../../context/ToastContext'
import type { Cafe } from '../../types/cafe'

export default function AdminCafeFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { cafes, getCafeById, createCafe, updateCafe } = useCafeData()
  const { showToast } = useToast()
  const [saving, setSaving] = useState(false)
  const cafe = id ? getCafeById(id) : undefined
  if (id && !cafe) return <div className="card-surface p-8 text-center"><h1 className="font-display text-2xl font-bold">Không tìm thấy quán</h1><Link to="/admin/cafes" className="mt-4 inline-block font-bold text-coffee-700">Quay lại danh sách</Link></div>
  const save = async (next: Cafe) => {
    setSaving(true)
    try { if (cafe) await updateCafe(next); else await createCafe(next); showToast(cafe ? 'Đã cập nhật quán' : 'Đã thêm quán', 'success'); navigate('/admin/cafes') } catch { showToast('Không thể lưu. Bản chỉnh sửa vẫn còn trên form để bạn thử lại.') } finally { setSaving(false) }
  }
  return <div><Link to="/admin/cafes" className="focus-ring inline-flex items-center gap-2 rounded-xl px-2 py-2 text-sm font-bold"><ArrowLeft className="h-4 w-4" />Quay lại danh sách</Link><div className="mb-7 mt-3"><p className="eyebrow">Quản lý quán</p><h1 className="mt-2 font-display text-4xl font-bold">{cafe ? 'Chỉnh sửa quán' : 'Thêm quán mới'}</h1><p className="mt-2 text-coffee-600">Điền các thông tin dễ hiểu bên dưới. ID và dữ liệu xu hướng được xử lý tự động.</p></div><CafeForm cafe={cafe} existingIds={cafes.map((item) => item.id)} saving={saving} onSubmit={save} onCancel={() => navigate('/admin/cafes')} /></div>
}
