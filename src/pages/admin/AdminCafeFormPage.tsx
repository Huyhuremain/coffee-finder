import { ArrowLeft } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate, useParams } from 'react-router-dom'
import CafeForm from '../../components/admin/CafeForm'
import { useCafeData } from '../../context/CafeDataContext'
import { useToast } from '../../context/ToastContext'
import type { Cafe } from '../../types/cafe'

export default function AdminCafeFormPage() {
  const { t } = useTranslation()
  const { id } = useParams()
  const navigate = useNavigate()
  const { cafes, getCafeById, createCafe, updateCafe } = useCafeData()
  const { showToast } = useToast()
  const [saving, setSaving] = useState(false)
  const cafe = id ? getCafeById(id) : undefined
  if (id && !cafe) return <div className="card-surface p-8 text-center"><h1 className="font-display text-2xl font-bold">{t('admin.form.notFound')}</h1><Link to="/admin/cafes" className="mt-4 inline-block font-bold text-coffee-700">{t('admin.form.back')}</Link></div>
  const save = async (next: Cafe) => {
    setSaving(true)
    try { if (cafe) await updateCafe(next); else await createCafe(next); showToast(cafe ? t('admin.form.updated') : t('admin.form.added'), 'success'); navigate('/admin/cafes') } catch { showToast(t('admin.form.saveFailed')) } finally { setSaving(false) }
  }
  return <div><Link to="/admin/cafes" className="focus-ring inline-flex items-center gap-2 rounded-xl px-2 py-2 text-sm font-bold"><ArrowLeft className="rtl:-scale-x-100 h-4 w-4" />{t('admin.form.back')}</Link><div className="mb-7 mt-3"><p className="eyebrow">{t('admin.cafes.nav')}</p><h1 className="mt-2 font-display text-4xl font-bold">{cafe ? t('admin.form.editTitle') : t('admin.form.addTitle')}</h1><p className="mt-2 text-coffee-600">{t('admin.form.description')}</p></div><CafeForm cafe={cafe} existingIds={cafes.map((item) => item.id)} saving={saving} onSubmit={save} onCancel={() => navigate('/admin/cafes')} /></div>
}
