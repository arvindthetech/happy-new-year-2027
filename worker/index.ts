/**
 * Cloudflare Worker entry for WishGlow — Happy New Year 2027.
 * Runs ONLY on HTML routes (/, /open, /create, /share, /about, /contact, /ad-banner.html)
 * so static assets stay 100% CDN-direct with zero Worker invocations.
 *
 * Responsibilities:
 * 1. Serve /ad-banner.html with Adsterra's exact synchronous banner snippet on the real origin.
 * 2. Dynamically inject personalized Open Graph & Twitter tags for WhatsApp previews.
 * 3. Inject allow-listed public runtime env vars (window.__WISHGLOW_ENV__) so Cloudflare
 *    Worker "Variables and Secrets" work instantly with zero rebuild needed.
 */

interface Fetcher {
  fetch: (input: Request | URL | string, init?: RequestInit) => Promise<Response>
}

interface Env {
  ASSETS: Fetcher
  VITE_SITE_URL?: string
  VITE_SITE_NAME?: string
  VITE_CONTACT_EMAIL?: string
  VITE_GA_MEASUREMENT_ID?: string
  VITE_ENABLE_ADS?: string
  VITE_AD_PREVIEW_MODE?: string
  VITE_ADSTERRA_BANNER_KEY?: string
  VITE_ADSTERRA_BANNER_SCRIPT_URL?: string
  VITE_ADSTERRA_BANNER_WIDTH?: string
  VITE_ADSTERRA_BANNER_HEIGHT?: string
  VITE_ADSTERRA_NATIVE_CONTAINER_ID?: string
  VITE_ADSTERRA_NATIVE_SCRIPT_URL?: string
}

const PUBLIC_ENV_KEYS = [
  'VITE_SITE_URL',
  'VITE_SITE_NAME',
  'VITE_CONTACT_EMAIL',
  'VITE_GA_MEASUREMENT_ID',
  'VITE_ENABLE_ADS',
  'VITE_AD_PREVIEW_MODE',
  'VITE_ADSTERRA_BANNER_KEY',
  'VITE_ADSTERRA_BANNER_SCRIPT_URL',
  'VITE_ADSTERRA_BANNER_WIDTH',
  'VITE_ADSTERRA_BANNER_HEIGHT',
  'VITE_ADSTERRA_NATIVE_CONTAINER_ID',
  'VITE_ADSTERRA_NATIVE_SCRIPT_URL',
] as const

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function safeJsonForInlineScript(data: Record<string, string>): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029')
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

function isValidHttpsUrl(value: string | undefined): string {
  if (!value) return ''
  try {
    const parsed = new URL(value.trim())
    return parsed.protocol === 'https:' ? parsed.toString() : ''
  } catch {
    return ''
  }
}

function collectPublicEnv(env: Env): Record<string, string> {
  const result: Record<string, string> = {}
  for (const key of PUBLIC_ENV_KEYS) {
    const value = env[key]
    if (typeof value === 'string' && value.trim() !== '') {
      result[key] = value.trim()
    }
  }
  return result
}

function renderBannerDocument(env: Env): Response {
  const enabled = env.VITE_ENABLE_ADS === 'true'
  const key = (env.VITE_ADSTERRA_BANNER_KEY?.trim() || '').replace(/[^a-zA-Z0-9_-]/g, '')
  const scriptUrl = isValidHttpsUrl(env.VITE_ADSTERRA_BANNER_SCRIPT_URL)
  const width = Number(env.VITE_ADSTERRA_BANNER_WIDTH) || 320
  const height = Number(env.VITE_ADSTERRA_BANNER_HEIGHT) || 50

  if (!enabled || !key || !scriptUrl) {
    return new Response('<!doctype html><html><body style="margin:0;background:transparent"></body></html>', {
      status: 200,
      headers: {
        'content-type': 'text/html; charset=UTF-8',
        'cache-control': 'no-store',
        'x-frame-options': 'SAMEORIGIN',
        'x-content-type-options': 'nosniff',
      },
    })
  }

  const safeKey = JSON.stringify(key)
  const safeSrc = escapeHtml(scriptUrl)
  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="referrer" content="origin" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: transparent;
        overflow: hidden;
      }
    </style>
  </head>
  <body>
    <script>
      atOptions = {
        'key' : ${safeKey},
        'format' : 'iframe',
        'height' : ${height},
        'width' : ${width},
        'params' : {}
      };
    </script>
    <script data-cfasync="false" src="${safeSrc}"></script>
  </body>
</html>`

  return new Response(html, {
    status: 200,
    headers: {
      'content-type': 'text/html; charset=UTF-8',
      'cache-control': 'no-store',
      'x-frame-options': 'SAMEORIGIN',
      'x-content-type-options': 'nosniff',
      'referrer-policy': 'origin',
    },
  })
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)

    // Real same-origin document for Adsterra synchronous 320x50 banner snippet
    if (url.pathname === '/ad-banner.html') {
      return renderBannerDocument(env)
    }

    const response = await env.ASSETS.fetch(request)

    const contentType = response.headers.get('content-type') || ''
    if (!contentType.includes('text/html')) {
      return response
    }

    const sender = cleanName(url.searchParams.get('from') || url.searchParams.get('name'))
    const origin = url.origin
    const ogImage = `${origin}/og-preview.jpg`

    const title = sender
      ? `${sender} ने आपको नव वर्ष 2027 की हार्दिक शुभकामनाएँ भेजी हैं`
      : 'नव वर्ष 2027 की हार्दिक शुभकामनाएँ — आपके लिए एक खास कार्ड'
    const description = sender
      ? `खोलकर देखें ${sender} का भेजा हुआ नव वर्ष शुभकामना कार्ड और अपना कार्ड बनाकर WhatsApp पर भेजें।`
      : 'अपने नाम के साथ सुंदर हिंदी नव वर्ष ग्रीटिंग कार्ड बनाएँ और परिवार व दोस्तों को WhatsApp पर भेजें।'

    const safeTitle = escapeHtml(title)
    const safeDesc = escapeHtml(description)
    const safeUrl = escapeHtml(url.toString())
    const safeImage = escapeHtml(ogImage)

    const publicEnv = collectPublicEnv(env)
    const runtimeScript = `<script>window.__WISHGLOW_ENV__=${safeJsonForInlineScript(publicEnv)};</script>`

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
      .replace(/<\/head>/i, `    ${runtimeScript}\n  </head>`)

    const headers = new Headers(response.headers)
    headers.set('content-type', 'text/html; charset=UTF-8')
    headers.set('cache-control', 'public, max-age=60')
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
