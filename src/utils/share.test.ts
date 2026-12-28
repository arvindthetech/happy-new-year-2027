import { describe, expect, it } from 'vitest'
import { getDisplaySenderName, isFriendlySenderName, sanitizeSenderName } from './name'
import { buildGreetingUrl, buildRouteWithSender, buildWhatsAppShareUrl, readSenderFromSearch } from './share'

describe('name sanitization and safety', () => {
  it('strips HTML tags, angle brackets, and extra whitespace', () => {
    expect(sanitizeSenderName('  <b>Arvind</b>  Kumar  ')).toBe('Arvind Kumar')
  })

  it('preserves Hindi Devanagari and emojis cleanly', () => {
    expect(sanitizeSenderName('अरविंद ✨')).toBe('अरविंद ✨')
  })

  it('enforces max length safely', () => {
    const longName = 'A'.repeat(45)
    expect(sanitizeSenderName(longName, 20).length).toBe(20)
  })

  it('blocks URLs and profanity while allowing normal names', () => {
    expect(isFriendlySenderName('Arvind')).toBe(true)
    expect(isFriendlySenderName('Priya Sharma')).toBe(true)
    expect(isFriendlySenderName('https://spam.example/x')).toBe(false)
    expect(getDisplaySenderName('https://evil.com/a', 'Someone Special')).toBe('Someone Special')
  })
})

describe('share URL helpers', () => {
  it('builds personalized greeting URL', () => {
    expect(buildGreetingUrl('Arvind', 'https://wishglow.in')).toBe('https://wishglow.in/?from=Arvind')
  })

  it('encodes Hindi names in query params', () => {
    const url = buildGreetingUrl('अरविंद', 'https://wishglow.in')
    expect(url).toContain('https://wishglow.in/?from=')
    expect(readSenderFromSearch(new URL(url).search)).toBe('अरविंद')
  })

  it('builds route with sender cleanly', () => {
    expect(buildRouteWithSender('/open', 'Arvind')).toBe('/open?from=Arvind')
    expect(buildRouteWithSender('/open', '')).toBe('/open')
  })

  it('generates WhatsApp wa.me deep link', () => {
    const wa = buildWhatsAppShareUrl('Arvind', 'https://wishglow.in/?from=Arvind', 'en')
    expect(wa.startsWith('https://wa.me/?text=')).toBe(true)
    expect(decodeURIComponent(wa)).toContain('Arvind')
    expect(decodeURIComponent(wa)).toContain('https://wishglow.in/?from=Arvind')
  })
})
