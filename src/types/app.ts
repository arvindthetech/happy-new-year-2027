export type Language = 'en' | 'hi'

export type OpenStage = 'envelope' | 'card' | 'celebration' | 'continue'

export interface AdSlotConfig {
  enabled: boolean
  clientId: string
  nativeSlotId: string
  bannerSlotId: string
  enableAffiliateFallback: boolean
}

export interface SiteConfig {
  brandName: string
  year: number
  siteUrl: string
  contactEmail: string
  gaMeasurementId: string
  maxNameLength: number
  ads: AdSlotConfig
}

export interface GiftIdea {
  id: string
  title: Record<Language, string>
  subtitle: Record<Language, string>
  tag: Record<Language, string>
  href: string
}
