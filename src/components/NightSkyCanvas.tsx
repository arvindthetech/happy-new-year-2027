import { useEffect, useRef } from 'react'

interface Petal {
  x: number
  y: number
  r: number
  vx: number
  vy: number
  alpha: number
  phase: number
  color: string
}

const PETAL_COLORS = ['#FF9800', '#FFD54F', '#C62828', '#F59E0B']

/**
 * Calm, joyful festive backdrop with soft marigold/gold petals drifting gently.
 * Lightweight on battery for older Android devices.
 */
export function NightSkyCanvas({ fireworksBoost = false }: { fireworksBoost?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const boostRef = useRef(fireworksBoost)

  useEffect(() => {
    boostRef.current = fireworksBoost
  }, [fireworksBoost])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    if (reducedMotion) return

    const isSmall = window.innerWidth < 640
    let width = window.innerWidth
    let height = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()

    const count = isSmall ? 14 : 22
    const petals: Petal[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 2.2 + Math.random() * 2.6,
      vx: (Math.random() - 0.5) * 0.22,
      vy: 0.25 + Math.random() * 0.35,
      alpha: 0.16 + Math.random() * 0.18,
      phase: Math.random() * Math.PI * 2,
      color: PETAL_COLORS[i % PETAL_COLORS.length],
    }))

    let rafId = 0
    let lastTime = performance.now()
    let paused = false

    const tick = (now: number) => {
      if (paused) return
      const dt = Math.min(now - lastTime, 48)
      lastTime = now
      const factor = dt / 16.667
      const speedMult = boostRef.current ? 1.8 : 1

      ctx.clearRect(0, 0, width, height)

      for (const p of petals) {
        p.phase += 0.018 * factor
        p.x += (p.vx + Math.sin(p.phase) * 0.16) * factor
        p.y += p.vy * speedMult * factor
        if (p.y > height + 10) {
          p.y = -10
          p.x = Math.random() * width
        }
        if (p.x < -10) p.x = width + 10
        if (p.x > width + 10) p.x = -10

        ctx.globalAlpha = boostRef.current ? Math.min(0.55, p.alpha * 1.6) : p.alpha
        ctx.beginPath()
        ctx.ellipse(p.x, p.y, p.r * 1.3, p.r * 0.78, p.phase, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.fill()
      }
      ctx.globalAlpha = 1

      rafId = window.requestAnimationFrame(tick)
    }

    const onVisibility = () => {
      if (document.hidden) {
        paused = true
        window.cancelAnimationFrame(rafId)
      } else {
        paused = false
        lastTime = performance.now()
        rafId = window.requestAnimationFrame(tick)
      }
    }

    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)
    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      <div className="festive-backdrop" />
      <div className="festive-pattern" />
      <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full" />
    </div>
  )
}
