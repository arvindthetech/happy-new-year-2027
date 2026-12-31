import { describe, expect, it } from 'vitest'
import { getDisplaySenderName, isFriendlySenderName, sanitizeSenderName } from './name'
import {
  buildGreetingUrl,
  buildRouteWithSender,
  buildWhatsAppShareUrl,
  readCardPayloadFromSearch,
  readSenderFromSearch,
  resolveCardMessage,
} from './share'

describe('name sanitization and safety', () => {
  it('strips HTML tags, angle brackets, and extra whitespace', () => {
    expect(sanitizeSenderName('  <b>अरविंद</b>  शर्मा  ')).toBe('अरविंद शर्मा')
  })

  it('preserves Hindi Devanagari cleanly', () => {
    expect(sanitizeSenderName('रमेश शर्मा')).toBe('रमेश शर्मा')
  })

  it('enforces max length safely', () => {
    const longName = 'अ'.repeat(45)
    expect(sanitizeSenderName(longName, 20).length).toBe(20)
  })

  it('blocks URLs and profanity while allowing normal names', () => {
    expect(isFriendlySenderName('Arvind')).toBe(true)
    expect(isFriendlySenderName('राजेश कुमार')).toBe(true)
    expect(isFriendlySenderName('https://spam.example/x')).toBe(false)
    expect(getDisplaySenderName('https://evil.com/a', 'शुभचिंतक')).toBe('शुभचिंतक')
  })
})

describe('share URL helpers and card payload', () => {
  it('builds personalized greeting URL', () => {
    expect(buildGreetingUrl('Arvind', 'https://wishglow.in')).toBe('https://wishglow.in/?from=Arvind')
  })

  it('round-trips Hindi card payload with receiver, style, and wish id', () => {
    const url = buildGreetingUrl(
      { from: 'अरविंद', to: 'रमेश जी', style: 'saffron', msgId: 'rel-1' },
      'https://happy-new-year-2027.phy-arv.workers.dev',
    )
    const parsed = readCardPayloadFromSearch(new URL(url).search)
    expect(parsed.from).toBe('अरविंद')
    expect(parsed.to).toBe('रमेश जी')
    expect(parsed.style).toBe('saffron')
    expect(parsed.msgId).toBe('rel-1')
    expect(resolveCardMessage(parsed)).toContain('भगवान की कृपा')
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

  it('generates Hindi WhatsApp wa.me deep link', () => {
    const wa = buildWhatsAppShareUrl('अरविंद', 'https://happy-new-year-2027.phy-arv.workers.dev/?from=Arvind', 'hi')
    expect(wa.startsWith('https://wa.me/?text=')).toBe(true)
    expect(decodeURIComponent(wa)).toContain('अरविंद')
    expect(decodeURIComponent(wa)).toContain('नव वर्ष 2027')
  })
})
