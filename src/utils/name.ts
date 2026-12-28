import { SITE_CONFIG } from '../config/site'

const HTML_TAGS_RE = /<[^>]*>/g
const URL_LIKE_RE = /(https?:\/\/|www\.|\.[a-z]{2,}\/)/i

// Lightweight family-safety guard (keeps common Indian & English names untouched)
const BLOCKED_TERMS = [
  'fuck', 'shit', 'bitch', 'asshole', 'bastard', 'dick', 'porn', 'xxx', 'nude', 'scam',
  'madarchod', 'bhenchod', 'chutiya', 'bhosdike', 'harami', 'randi',
]

function stripControlChars(input: string): string {
  let out = ''
  for (const ch of input) {
    const code = ch.charCodeAt(0)
    if (code >= 0x20 && !(code >= 0x7f && code <= 0x9f)) {
      out += ch
    }
  }
  return out
}

export function sanitizeSenderName(raw: string | null | undefined, maxLength = SITE_CONFIG.maxNameLength): string {
  if (!raw) return ''
  let cleaned = stripControlChars(raw)
    .replace(HTML_TAGS_RE, '')
    .replace(/[<>"'`\\]/g, '')
    .replace(/\s+/g, ' ')
    .trim()

  if (!cleaned) return ''

  // Limit length without breaking grapheme clusters / Devanagari conjuncts awkwardly
  const chars = Array.from(cleaned)
  if (chars.length > maxLength) {
    cleaned = chars.slice(0, maxLength).join('').trim()
  }

  return cleaned
}

export function isFriendlySenderName(raw: string): boolean {
  const cleaned = sanitizeSenderName(raw)
  if (!cleaned) return false
  if (URL_LIKE_RE.test(cleaned)) return false

  const lower = cleaned.toLowerCase().replace(/[^a-z0-9]/g, '')
  return !BLOCKED_TERMS.some((term) => lower.includes(term))
}

export function getDisplaySenderName(raw: string | null | undefined, fallback: string): string {
  const cleaned = sanitizeSenderName(raw)
  if (!cleaned || !isFriendlySenderName(cleaned)) {
    return fallback
  }
  return cleaned
}
