import { Languages } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { usePreferences } from '../context/PreferencesContext'
import { changeLanguage, getLanguageName, languages } from '../i18n'
import type { DistanceUnit } from '../utils/format'

const selectClass = 'focus-ring h-10 rounded-xl border border-coffee-200 bg-white px-2 text-sm font-semibold text-coffee-950'

export function LanguageSelect() {
  const { t, i18n } = useTranslation()
  return <label className="flex items-center gap-2"><Languages className="hidden h-4 w-4 sm:block" aria-hidden="true" /><span className="sr-only">{t('common.language')}</span><select value={i18n.language} onChange={(event) => void changeLanguage(event.target.value)} className={selectClass}>{languages.map((code) => <option key={code} value={code} lang={code}>{getLanguageName(code)}</option>)}</select></label>
}

export function DistanceUnitSelect() {
  const { t } = useTranslation()
  const { distanceUnit, setDistanceUnit } = usePreferences()
  return <label className="flex items-center gap-2 text-sm">{t('common.distanceUnit')}<select value={distanceUnit} onChange={(event) => setDistanceUnit(event.target.value as DistanceUnit)} className={selectClass}><option value="km">{t('common.kilometers')}</option><option value="mi">{t('common.miles')}</option></select></label>
}
