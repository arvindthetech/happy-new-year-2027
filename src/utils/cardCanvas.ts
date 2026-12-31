import { getCardStyle } from '../config/cardStyles'
import { SITE_CONFIG } from '../config/site'
import type { CardPayload } from '../types/app'
import { resolveCardMessage } from './share'

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.split(/\s+/).filter(Boolean)
  const lines: string[] = []
  let current = ''

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate
    } else {
      if (current) lines.push(current)
      current = word
    }
  }
  if (current) lines.push(current)
  return lines
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.lineTo(x + w - r, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + r)
  ctx.lineTo(x + w, y + h - r)
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  ctx.lineTo(x + r, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - r)
  ctx.lineTo(x, y + r)
  ctx.quadraticCurveTo(x, y, x + r, y)
  ctx.closePath()
}

function drawDiyaMotif(ctx: CanvasRenderingContext2D, cx: number, cy: number, color: string): void {
  ctx.save()
  ctx.translate(cx, cy)

  // Flame
  ctx.beginPath()
  ctx.moveTo(0, -24)
  ctx.quadraticCurveTo(13, -6, 0, 4)
  ctx.quadraticCurveTo(-13, -6, 0, -24)
  ctx.fillStyle = '#FFD54F'
  ctx.fill()

  // Inner flame
  ctx.beginPath()
  ctx.moveTo(0, -16)
  ctx.quadraticCurveTo(6, -5, 0, 1)
  ctx.quadraticCurveTo(-6, -5, 0, -16)
  ctx.fillStyle = '#FFF8E1'
  ctx.fill()

  // Lamp bowl
  ctx.beginPath()
  ctx.moveTo(-26, 8)
  ctx.quadraticCurveTo(0, 26, 26, 8)
  ctx.closePath()
  ctx.fillStyle = color
  ctx.fill()

  ctx.restore()
}

/**
 * Generates a crisp 1080x1350 HD PNG greeting card right inside the browser
 * with full Devanagari typography and subtle viral footer watermark.
 */
export async function generateGreetingCardBlob(payload: CardPayload): Promise<Blob> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await document.fonts.ready
    } catch {
      // Proceed with fallback fonts if font loading fails
    }
  }

  const W = 1080
  const H = 1350
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas 2D context unavailable')

  const style = getCardStyle(payload.style)
  const sender = payload.from.trim() || 'शुभचिंतक'
  const receiver = payload.to?.trim() || 'आपको एवं आपके पूरे परिवार को'
  const message = resolveCardMessage(payload)

  // Outer festive silk background
  ctx.fillStyle = style.outerBg
  ctx.fillRect(0, 0, W, H)

  // Subtle decorative marigold dots along top & bottom edges
  ctx.fillStyle = style.frameColor
  ctx.globalAlpha = 0.25
  for (let x = 44; x < W; x += 56) {
    ctx.beginPath()
    ctx.arc(x, 28, 7, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.arc(x, H - 28, 7, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 1

  // Inner warm ivory card panel
  drawRoundedRect(ctx, 56, 62, W - 112, H - 124, 34)
  ctx.fillStyle = style.innerBg
  ctx.fill()

  // Outer accent border
  ctx.lineWidth = 6
  ctx.strokeStyle = style.frameColor
  ctx.stroke()

  // Fine inner border
  drawRoundedRect(ctx, 78, 84, W - 156, H - 168, 24)
  ctx.lineWidth = 2
  ctx.strokeStyle = style.accentColor
  ctx.globalAlpha = 0.45
  ctx.stroke()
  ctx.globalAlpha = 1

  // Festive diya motif at top center
  drawDiyaMotif(ctx, W / 2, 165, style.accentColor)

  // Main Hindi Title
  ctx.textAlign = 'center'
  ctx.fillStyle = style.headingColor
  ctx.font = '700 58px "Noto Sans Devanagari", "Hind", "Poppins", sans-serif'
  ctx.fillText('नव वर्ष 2027 की', W / 2, 288)
  ctx.fillText('हार्दिक शुभकामनाएँ', W / 2, 368)

  // Decorative gold divider
  ctx.fillStyle = style.frameColor
  ctx.fillRect(W / 2 - 120, 408, 240, 4)

  // Receiver salutation
  ctx.fillStyle = style.accentColor
  ctx.font = '600 34px "Noto Sans Devanagari", "Hind", sans-serif'
  const salutation = payload.to?.trim() ? `प्रिय ${receiver},` : `${receiver},`
  const receiverLines = wrapTextLines(ctx, salutation, W - 260)
  let y = 478
  for (const line of receiverLines.slice(0, 2)) {
    ctx.fillText(line, W / 2, y)
    y += 48
  }

  // Main heartfelt Hindi wish
  ctx.fillStyle = style.bodyColor
  ctx.font = '500 38px "Noto Sans Devanagari", "Hind", sans-serif'
  const msgLines = wrapTextLines(ctx, message, W - 240)
  const lineHeight = 66
  y = Math.max(y + 34, 570)
  for (const line of msgLines.slice(0, 6)) {
    ctx.fillText(line, W / 2, y)
    y += lineHeight
  }

  // Divider above sender name
  const sigY = Math.max(y + 42, 950)
  ctx.strokeStyle = style.accentColor
  ctx.globalAlpha = 0.28
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(W / 2 - 180, sigY)
  ctx.lineTo(W / 2 + 180, sigY)
  ctx.stroke()
  ctx.globalAlpha = 1

  // Sender signature
  ctx.fillStyle = style.metaColor
  ctx.font = '500 30px "Noto Sans Devanagari", "Hind", sans-serif'
  ctx.fillText('शुभकामनाओं सहित,', W / 2, sigY + 56)

  ctx.fillStyle = style.headingColor
  ctx.font = '700 48px "Noto Sans Devanagari", "Hind", "Poppins", sans-serif'
  ctx.fillText(sender, W / 2, sigY + 122)

  // Subtle viral watermark footer
  ctx.fillStyle = style.metaColor
  ctx.font = '500 22px "Noto Sans Devanagari", "Hind", sans-serif'
  ctx.fillText('यह शुभकामना कार्ड यहाँ बनाइए', W / 2, H - 148)

  ctx.fillStyle = style.headingColor
  ctx.font = '600 24px "Poppins", "Hind", sans-serif'
  ctx.fillText(SITE_CONFIG.displayDomain, W / 2, H - 112)

  return await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob)
        else reject(new Error('Failed to export greeting card PNG'))
      },
      'image/png',
      0.95,
    )
  })
}

export async function downloadGreetingCardPng(payload: CardPayload): Promise<boolean> {
  try {
    const blob = await generateGreetingCardBlob(payload)
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `nav-varsh-2027-${payload.from ? payload.from.trim().slice(0, 18).replace(/\s+/g, '-') : 'card'}.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.setTimeout(() => URL.revokeObjectURL(url), 4000)
    return true
  } catch {
    return false
  }
}
