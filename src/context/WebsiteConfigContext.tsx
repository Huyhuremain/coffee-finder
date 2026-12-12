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

export const WEBSITE_CONFIG_STORAGE_KEY = 'coffee-finder:website-config:v2'
/** Empty text means: use the translated text for the visitor's language. */
export const defaultWebsiteConfig: WebsiteConfig = {
  siteName: 'Coffee Finder',
  logoUrl: '',
  theme: 'coffee',
  hero: { eyebrow: '', title: '', description: '', searchPlaceholder: '' },
  sections: {
    nearby: { title: '', description: '', visible: true },
    topRated: { title: '', description: '', visible: true },
    trending: { title: '', description: '', visible: true },
  },
  sectionOrder: ['nearby', 'topRated', 'trending'],
  footer: { description: '', ctaLabel: '' },
}

const themes = new Set<ThemeName>(['coffee', 'forest', 'terracotta'])
const sectionIds = new Set<HomeSectionId>(['nearby', 'topRated', 'trending'])
const isText = (value: unknown) => typeof value === 'string'

export function isValidWebsiteConfig(value: unknown): value is WebsiteConfig {
  if (!value || typeof value !== 'object') return false
  const config = value as WebsiteConfig
  if (!isText(config.siteName) || !config.siteName.trim() || !isText(config.logoUrl) || !themes.has(config.theme)) return false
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
    if (!isValidWebsiteConfig(next)) throw new Error('Invalid website settings.')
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
