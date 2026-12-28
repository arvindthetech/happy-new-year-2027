import { SITE_CONFIG } from '../config/site'
import { TRANSLATIONS } from '../i18n/translations'
import type { Language } from '../types/app'
import { isFriendlySenderName, sanitizeSenderName } from './name'

export function buildGreetingUrl(senderName: string, origin?: string): string {
  const base = (origin || SITE_CONFIG.siteUrl).replace(/\/+$/, '')
  const cleaned = sanitizeSenderName(senderName)
  if (!cleaned || !isFriendlySenderName(cleaned)) {
    return `${base}/`
  }
  const params = new URLSearchParams({ from: cleaned })
  return `${base}/?${params.toString()}`
}

export function buildRouteWithSender(path: string, senderName?: string | null): string {
  const cleaned = sanitizeSenderName(senderName)
  if (!cleaned || !isFriendlySenderName(cleaned)) {
    return path
  }
  const params = new URLSearchParams({ from: cleaned })
  return `${path}?${params.toString()}`
}

export function readSenderFromSearch(search: string): string {
  const params = new URLSearchParams(search)
  const raw = params.get('from') || params.get('name') || ''
  const cleaned = sanitizeSenderName(raw)
  return isFriendlySenderName(cleaned) ? cleaned : ''
}

export function buildWhatsAppShareUrl(senderName: string, url: string, lang: Language): string {
  const message = TRANSLATIONS[lang].whatsappMessage(senderName, url)
  return `https://wa.me/?text=${encodeURIComponent(message)}`
}

export async function copyTextSafely(text: string): Promise<boolean> {
  // Primary modern Clipboard API
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Fall through for WhatsApp in-app WebView or non-secure context
    }
  }

  // Reliable fallback textarea copy for older mobile WebViews
  if (typeof document !== 'undefined') {
    try {
      const textarea = document.createElement('textarea')
      textarea.value = text
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'fixed'
      textarea.style.top = '-9999px'
      textarea.style.left = '-9999px'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      textarea.setSelectionRange(0, text.length)
      const ok = document.execCommand('copy')
      document.body.removeChild(textarea)
      return ok
    } catch {
      return false
    }
  }

  return false
}
