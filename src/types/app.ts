export type Language = 'hi' | 'en'

export type CardStyleId = 'red-gold' | 'saffron' | 'maroon' | 'ivory-gold'

export type WishCategory = 'traditional' | 'family' | 'short' | 'religious'

export interface CardStylePreset {
  id: CardStyleId
  label: Record<Language, string>
  outerBg: string
  frameColor: string
  innerBg: string
  accentColor: string
  headingColor: string
  bodyColor: string
  metaColor: string
  swatchClass: string
  borderClass: string
  panelBgClass: string
  accentTextClass: string
  headingTextClass: string
  bodyTextClass: string
  dividerClass: string
}

export interface WishTemplate {
  id: string
  category: WishCategory
  text: string
}

export interface AdSlotConfig {
  /** Master kill-switch. Set VITE_ENABLE_ADS=false to disable all ads instantly. */
  enabled: boolean
  /** Shows subtle test placement boxes when enabled=false (for layout checks only). */
  previewMode: boolean
  /** Adsterra (or compatible) 320x50 banner zone key & script URL */
  bannerKey: string
  bannerScriptUrl: string
  bannerWidth: number
  bannerHeight: number
  /** Adsterra (or compatible) Native Banner container ID & script URL */
  nativeContainerId: string
  nativeScriptUrl: string
}

export interface SiteConfig {
  brandName: string
  year: number
  siteUrl: string
  displayDomain: string
  contactEmail: string
  gaMeasurementId: string
  maxNameLength: number
  maxMessageLength: number
  ads: AdSlotConfig
}

export interface CardPayload {
  from: string
  to?: string
  style: CardStyleId
  msgId?: string
  customMsg?: string
}
