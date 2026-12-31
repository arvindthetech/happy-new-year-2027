import type { SiteConfig } from '../types/app'

type PublicEnvMap = Record<string, string | undefined>

declare global {
  interface Window {
    __WISHGLOW_ENV__?: PublicEnvMap
  }
}

function getEnv(key: string): string | undefined {
  if (typeof window !== 'undefined') {
    const runtimeVal = window.__WISHGLOW_ENV__?.[key]
    if (typeof runtimeVal === 'string' && runtimeVal.trim() !== '') {
      return runtimeVal.trim()
    }
  }
  const buildVal = (import.meta.env as PublicEnvMap)[key]
  if (typeof buildVal === 'string' && buildVal.trim() !== '') {
    return buildVal.trim()
  }
  return undefined
}

function isValidHttpsUrl(value: string | undefined): string {
  if (!value) return ''
  try {
    const parsed = new URL(value.trim())
    return parsed.protocol === 'https:' ? parsed.toString() : ''
  } catch {
    return ''
  }
}

const envUrl = getEnv('VITE_SITE_URL')
const siteUrl = envUrl && envUrl.startsWith('http')
  ? envUrl.replace(/\/+$/, '')
  : (typeof window !== 'undefined' ? window.location.origin : 'https://happy-new-year-2027.phy-arv.workers.dev')

let displayDomain = 'happy-new-year-2027.phy-arv.workers.dev'
try {
  displayDomain = new URL(siteUrl).host
} catch {
  // keep default
}

export const SITE_CONFIG: SiteConfig = {
  brandName: getEnv('VITE_SITE_NAME') || 'नव वर्ष 2027',
  year: 2027,
  siteUrl,
  displayDomain,
  contactEmail: getEnv('VITE_CONTACT_EMAIL') || 'hello@wishglow.in',
  gaMeasurementId: getEnv('VITE_GA_MEASUREMENT_ID') || '',
  maxNameLength: 32,
  maxMessageLength: 260,
  ads: {
    enabled: getEnv('VITE_ENABLE_ADS') === 'true',
    previewMode: getEnv('VITE_AD_PREVIEW_MODE') === 'true',
    bannerKey: (getEnv('VITE_ADSTERRA_BANNER_KEY') || '').replace(/[^a-zA-Z0-9_-]/g, ''),
    bannerScriptUrl: isValidHttpsUrl(getEnv('VITE_ADSTERRA_BANNER_SCRIPT_URL')),
    bannerWidth: Number(getEnv('VITE_ADSTERRA_BANNER_WIDTH')) || 320,
    bannerHeight: Number(getEnv('VITE_ADSTERRA_BANNER_HEIGHT')) || 50,
    nativeContainerId: (getEnv('VITE_ADSTERRA_NATIVE_CONTAINER_ID') || '').replace(/[^a-zA-Z0-9_-]/g, ''),
    nativeScriptUrl: isValidHttpsUrl(getEnv('VITE_ADSTERRA_NATIVE_SCRIPT_URL')),
  },
}
