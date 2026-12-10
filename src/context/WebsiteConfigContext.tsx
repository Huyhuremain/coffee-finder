import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type ThemeName = 'coffee' | 'forest' | 'terracotta'
export type HomeSectionId = 'nearby' | 'topRated' | 'trending'

export interface WebsiteConfig {
  siteName: string
  logoUrl: string
  theme: ThemeName
  hero: { eyebrow: string; title: string; description: string; searchPlaceholder: string }
  sections: Record<HomeSectionId, { title: string; description: string; visible: boolean }>
  sectionOrder: HomeSectionId[]
  footer: { description: string; ctaLabel: string }
}

export const WEBSITE_CONFIG_STORAGE_KEY = 'coffee-finder:website-config:v1'
export const defaultWebsiteConfig: WebsiteConfig = {
  siteName: 'Coffee Finder',
  logoUrl: '',
  theme: 'coffee',
  hero: {
    eyebrow: 'Một nơi hợp gu, ngay trong tầm mắt',
    title: 'Tìm quán cà phê cho nhịp riêng của bạn.',
    description: 'Từ góc làm việc yên tĩnh đến khoảng sân đầy nắng — tìm kiếm, lọc và lưu lại không gian phù hợp chỉ trong vài chạm.',
    searchPlaceholder: 'Tên quán, quận hoặc thành phố...',
  },
  sections: {
    nearby: { title: 'Quanh bạn lúc này', description: 'Các quán gần vị trí tham chiếu, sắp xếp theo khoảng cách đường chim bay.', visible: true },
    topRated: { title: 'Điểm số đáng tin cậy', description: 'Xếp hạng có trọng số cân bằng giữa số sao và số lượng đánh giá minh họa.', visible: true },
    trending: { title: 'Đang được chú ý', description: 'Tính từ lượt xem, lượt lưu và mức tăng quan tâm trong bộ dữ liệu demo.', visible: true },
  },
  sectionOrder: ['nearby', 'topRated', 'trending'],
  footer: {
    description: 'Khám phá không gian phù hợp với nhịp của bạn. Toàn bộ quán, đánh giá và xu hướng đều là dữ liệu minh họa.',
    ctaLabel: 'Khám phá quán',
  },
}

const themes = new Set<ThemeName>(['coffee', 'forest', 'terracotta'])
const sectionIds = new Set<HomeSectionId>(['nearby', 'topRated', 'trending'])
const isText = (value: unknown, allowEmpty = false) => typeof value === 'string' && (allowEmpty || value.trim().length > 0)

export function isValidWebsiteConfig(value: unknown): value is WebsiteConfig {
  if (!value || typeof value !== 'object') return false
  const config = value as WebsiteConfig
  if (!isText(config.siteName) || !isText(config.logoUrl, true) || !themes.has(config.theme)) return false
  if (!config.hero || !isText(config.hero.eyebrow) || !isText(config.hero.title) || !isText(config.hero.description) || !isText(config.hero.searchPlaceholder)) return false
  if (!config.footer || !isText(config.footer.description) || !isText(config.footer.ctaLabel)) return false
  if (!Array.isArray(config.sectionOrder) || config.sectionOrder.length !== 3 || new Set(config.sectionOrder).size !== 3 || !config.sectionOrder.every((id) => sectionIds.has(id))) return false
  return [...sectionIds].every((id) => {
    const section = config.sections?.[id]
    return section && isText(section.title) && isText(section.description) && typeof section.visible === 'boolean'
  })
}

export function readWebsiteConfig(): WebsiteConfig {
  try {
    const raw = localStorage.getItem(WEBSITE_CONFIG_STORAGE_KEY)
    if (!raw) return defaultWebsiteConfig
    const parsed: unknown = JSON.parse(raw)
    return isValidWebsiteConfig(parsed) ? parsed : defaultWebsiteConfig
  } catch {
    return defaultWebsiteConfig
  }
}

interface WebsiteConfigContextValue {
  config: WebsiteConfig
  saveConfig: (config: WebsiteConfig) => void
  resetConfig: () => void
}

const WebsiteConfigContext = createContext<WebsiteConfigContextValue | undefined>(undefined)

export function WebsiteConfigProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<WebsiteConfig>(readWebsiteConfig)

  useEffect(() => {
    document.documentElement.dataset.theme = config.theme
  }, [config.theme])

  const saveConfig = useCallback((next: WebsiteConfig) => {
    if (!isValidWebsiteConfig(next)) throw new Error('Cấu hình website chưa hợp lệ.')
    localStorage.setItem(WEBSITE_CONFIG_STORAGE_KEY, JSON.stringify(next))
    setConfig(next)
  }, [])

  const resetConfig = useCallback(() => {
    localStorage.removeItem(WEBSITE_CONFIG_STORAGE_KEY)
    setConfig(defaultWebsiteConfig)
  }, [])

  const value = useMemo(() => ({ config, saveConfig, resetConfig }), [config, saveConfig, resetConfig])
  return <WebsiteConfigContext.Provider value={value}>{children}</WebsiteConfigContext.Provider>
}

export function useWebsiteConfig() {
  const context = useContext(WebsiteConfigContext)
  if (!context) throw new Error('useWebsiteConfig must be used within WebsiteConfigProvider')
  return context
}
