import { DEFAULT_CARD_STYLE, getCardStyle } from '../config/cardStyles'
import { SITE_CONFIG } from '../config/site'
import { DEFAULT_WISH_ID, getWishById } from '../data/wishes'
import { TRANSLATIONS } from '../i18n/translations'
import type { CardPayload, Language } from '../types/app'
import { isFriendlySenderName, sanitizeSenderName } from './name'

export function buildCardSearchParams(payload: CardPayload): URLSearchParams {
  const params = new URLSearchParams()
  const from = sanitizeSenderName(payload.from)
  if (from && isFriendlySenderName(from)) {
    params.set('from', from)
  }
  const to = sanitizeSenderName(payload.to)
  if (to && isFriendlySenderName(to)) {
    params.set('to', to)
  }
  if (payload.style && payload.style !== DEFAULT_CARD_STYLE) {
    params.set('style', payload.style)
  }
  const custom = payload.customMsg ? sanitizeSenderName(payload.customMsg, SITE_CONFIG.maxMessageLength) : ''
  if (custom && isFriendlySenderName(custom)) {
    const preset = getWishById(payload.msgId)
    if (custom === preset.text) {
      if (preset.id !== DEFAULT_WISH_ID) {
        params.set('msg', preset.id)
      }
    } else {
      params.set('cmsg', custom)
    }
  } else if (payload.msgId && payload.msgId !== DEFAULT_WISH_ID) {
    params.set('msg', payload.msgId)
  }
  return params
}

export function buildGreetingUrl(input: string | CardPayload, origin?: string): string {
  const base = (origin || SITE_CONFIG.siteUrl).replace(/\/+$/, '')
  if (typeof input === 'string') {
    const cleaned = sanitizeSenderName(input)
    if (!cleaned || !isFriendlySenderName(cleaned)) {
      return `${base}/`
    }
    const params = new URLSearchParams({ from: cleaned })
    return `${base}/?${params.toString()}`
  }
  const params = buildCardSearchParams(input)
  const qs = params.toString()
  return qs ? `${base}/?${qs}` : `${base}/`
}

export function buildRouteWithPayload(path: string, payload: CardPayload): string {
  const params = buildCardSearchParams(payload)
  const qs = params.toString()
  return qs ? `${path}?${qs}` : path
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

export function readCardPayloadFromSearch(search: string): CardPayload {
  const params = new URLSearchParams(search)
  const from = readSenderFromSearch(search)
  const rawTo = sanitizeSenderName(params.get('to') || '')
  const to = isFriendlySenderName(rawTo) ? rawTo : ''
  const style = getCardStyle(params.get('style')).id
  const msgId = getWishById(params.get('msg')).id
  const rawCustom = sanitizeSenderName(params.get('cmsg') || '', SITE_CONFIG.maxMessageLength)
  const customMsg = rawCustom && isFriendlySenderName(rawCustom) ? rawCustom : ''
  return { from, to, style, msgId, customMsg }
}

export function resolveCardMessage(payload: CardPayload): string {
  if (payload.customMsg && payload.customMsg.trim()) {
    return payload.customMsg.trim()
  }
  return getWishById(payload.msgId).text
}

export function buildWhatsAppShareUrl(senderName: string, url: string, lang: Language): string {
  const message = TRANSLATIONS[lang].whatsappMessage(senderName, url)
  return `https://wa.me/?text=${encodeURIComponent(message)}`
}

export async function copyTextSafely(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Fall through for WhatsApp in-app WebView
    }
  }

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
