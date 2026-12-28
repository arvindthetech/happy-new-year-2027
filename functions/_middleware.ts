/**
 * Cloudflare Pages Edge Middleware:
 * Dynamically injects personalized Open Graph & Twitter tags when a link includes ?from=Name
 * so WhatsApp, Telegram, and Facebook previews show the sender's name with zero database.
 */

interface Env {
  ASSETS: { fetch: (req: Request) => Promise<Response> }
}

interface PagesContext {
  request: Request
  next: () => Promise<Response>
  env: Env
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function cleanName(raw: string | null): string {
  if (!raw) return ''
  let withoutControls = ''
  for (const ch of raw) {
    const code = ch.charCodeAt(0)
    if (code >= 0x20 && !(code >= 0x7f && code <= 0x9f)) {
      withoutControls += ch
    }
  }
  const stripped = withoutControls
    .replace(/<[^>]*>/g, '')
    .replace(/[<>"'`\\]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  if (/(https?:\/\/|www\.)/i.test(stripped)) return ''
  return Array.from(stripped).slice(0, 30).join('').trim()
}

export async function onRequest(context: PagesContext): Promise<Response> {
  const url = new URL(context.request.url)
  const response = await context.next()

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

  return new Response(html, {
    status: response.status,
    statusText: response.statusText,
    headers,
  })
}
