import type { SiteConfig } from '../types/app'

const envUrl = import.meta.env.VITE_SITE_URL?.trim()

function isValidHttpsUrl(value: string | undefined): string {
  if (!value) return ''
  const trimmed = value.trim()
  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === 'https:' ? parsed.toString() : ''
  } catch {
    return ''
  }
}

export const SITE_CONFIG: SiteConfig = {
  brandName: import.meta.env.VITE_SITE_NAME?.trim() || 'WishGlow',
  year: 2027,
  siteUrl: envUrl && envUrl.startsWith('http')
    ? envUrl.replace(/\/+$/, '')
    : (typeof window !== 'undefined' ? window.location.origin : 'https://happy-new-year-2027.pages.dev'),
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL?.trim() || 'hello@wishglow.in',
  gaMeasurementId: import.meta.env.VITE_GA_MEASUREMENT_ID?.trim() || '',
  maxNameLength: 30,
  ads: {
    enabled: import.meta.env.VITE_ENABLE_ADS === 'true',
    previewMode: import.meta.env.VITE_AD_PREVIEW_MODE === 'true',
    bannerKey: (import.meta.env.VITE_ADSTERRA_BANNER_KEY?.trim() || '').replace(/[^a-zA-Z0-9_-]/g, ''),
    bannerScriptUrl: isValidHttpsUrl(import.meta.env.VITE_ADSTERRA_BANNER_SCRIPT_URL),
    bannerWidth: Number(import.meta.env.VITE_ADSTERRA_BANNER_WIDTH) || 320,
    bannerHeight: Number(import.meta.env.VITE_ADSTERRA_BANNER_HEIGHT) || 50,
    nativeContainerId: (import.meta.env.VITE_ADSTERRA_NATIVE_CONTAINER_ID?.trim() || '').replace(/[^a-zA-Z0-9_-]/g, ''),
    nativeScriptUrl: isValidHttpsUrl(import.meta.env.VITE_ADSTERRA_NATIVE_SCRIPT_URL),
  },
}
