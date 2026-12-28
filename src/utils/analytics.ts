import { SITE_CONFIG } from '../config/site'

type AnalyticsParams = Record<string, string | number | boolean | undefined>

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

let initialized = false

/**
 * Deferred, non-blocking GA4 bootstrap. Safe no-op if VITE_GA_MEASUREMENT_ID is unset.
 */
export function initAnalytics(): void {
  if (initialized || typeof window === 'undefined') return
  const id = SITE_CONFIG.gaMeasurementId
  if (!id) return
  initialized = true

  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args)
  }
  window.gtag('js', new Date())
  window.gtag('config', id, {
    send_page_view: true,
    anonymize_ip: true,
  })

  const inject = () => {
    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
    document.head.appendChild(script)
  }

  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(inject, { timeout: 3000 })
  } else {
    globalThis.setTimeout(inject, 1500)
  }
}

export function trackEvent(eventName: string, params?: AnalyticsParams): void {
  if (typeof window === 'undefined') return
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params)
  }
}
