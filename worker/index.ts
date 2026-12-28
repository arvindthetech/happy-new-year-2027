/**
 * Cloudflare Worker entry for WishGlow — Happy New Year 2027.
 * Runs ONLY on HTML greeting routes (/, /open, /create, /share) via run_worker_first
 * so static assets stay 100% CDN-direct with zero Worker invocations.
 * Dynamically injects personalized Open Graph & Twitter tags for WhatsApp previews.
 */

interface Fetcher {
  fetch: (input: Request | URL | string, init?: RequestInit) => Promise<Response>
}

interface Env {
  ASSETS: Fetcher
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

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

function cleanName(raw: string | null): string {
  if (!raw) return ''
  const stripped = stripControlChars(raw)
    .replace(/<[^>]*>/g, '')
    .replace(/[<>"'`\\]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  if (/(https?:\/\/|www\.)/i.test(stripped)) return ''
  return Array.from(stripped).slice(0, 30).join('').trim()
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    const response = await env.ASSETS.fetch(request)

    const contentType = response.headers.get('content-type') || ''
    if (!contentType.includes('text/html')) {
      return response
    }

    const sender = cleanName(url.searchParams.get('from') || url.searchParams.get('name'))
    const origin = url.origin
    const ogImage = `${origin}/og-preview.jpg`

    const title = sender
      ? `${sender} sent you a New Year 2027 surprise!`
      : 'Someone special sent you a New Year 2027 surprise'
    const description = sender
      ? `Tap the golden heart to open your glowing Happy New Year 2027 envelope from ${sender} ✨`
      : 'Tap to open your glowing envelope for Happy New Year 2027 ✨ No login, instant WhatsApp greeting.'

    const safeTitle = escapeHtml(title)
    const safeDesc = escapeHtml(description)
    const safeUrl = escapeHtml(url.toString())
    const safeImage = escapeHtml(ogImage)

    let html = await response.text()
    html = html
      .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
      .replace(
        /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
        `<link rel="canonical" href="${escapeHtml(`${origin}/`)}" />`,
      )
      .replace(
        /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
        `<meta property="og:title" content="${safeTitle}" />`,
      )
      .replace(
        /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
        `<meta property="og:description" content="${safeDesc}" />`,
      )
      .replace(
        /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
        `<meta property="og:url" content="${safeUrl}" />`,
      )
      .replace(
        /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
        `<meta property="og:image" content="${safeImage}" />`,
      )
      .replace(
        /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
        `<meta name="twitter:title" content="${safeTitle}" />`,
      )
      .replace(
        /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
        `<meta name="twitter:description" content="${safeDesc}" />`,
      )
      .replace(
        /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
        `<meta name="twitter:image" content="${safeImage}" />`,
      )

    const headers = new Headers(response.headers)
    headers.set('content-type', 'text/html; charset=UTF-8')
    headers.set('cache-control', 'public, max-age=300')
    headers.set('x-content-type-options', 'nosniff')
    headers.set('x-frame-options', 'DENY')
    headers.set('referrer-policy', 'strict-origin-when-cross-origin')
    headers.set('permissions-policy', 'camera=(), microphone=(), geolocation=(), payment=()')

    return new Response(html, {
      status: response.status,
      statusText: response.statusText,
      headers,
    })
  },
}
