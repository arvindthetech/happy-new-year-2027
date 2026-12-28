export type Language = 'en' | 'hi'

export type OpenStage = 'envelope' | 'card' | 'celebration' | 'continue'

export interface AdSlotConfig {
  /** Master kill-switch. Set VITE_ENABLE_ADS=false to disable all ads instantly. */
  enabled: boolean
  /** Shows subtle test placement boxes when enabled=false (for layout checks only). */
  previewMode: boolean
  /** Adsterra (or compatible) 320x50 banner zone key & invoke.js script URL */
  bannerKey: string
  bannerScriptUrl: string
  bannerWidth: number
  bannerHeight: number
  /** Adsterra (or compatible) Native Banner container ID & invoke.js script URL */
  nativeContainerId: string
  nativeScriptUrl: string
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
