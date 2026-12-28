import { useEffect, useRef } from 'react'

interface Mote {
  x: number
  y: number
  r: number
  vx: number
  vy: number
  alpha: number
  phase: number
}

interface Ember {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
  color: string
  size: number
}

const CELEBRATION_GOLD = ['#F5EFE2', '#E3C485', '#D9B878', '#C99B4E']

/**
 * Calm candlelight background with drifting warm gold dust motes and fine paper grain.
 * Lightweight on battery/GPU for budget Android devices. Fires gentle gold sky sparks
 * only when celebration mode is active.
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
    const cores = navigator.hardwareConcurrency || 4
    const isLowPower = cores <= 4 || window.innerWidth < 640

    let width = window.innerWidth
    let height = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, isLowPower ? 1.5 : 2)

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

    const moteCount = reducedMotion ? 12 : isLowPower ? 22 : 34
    const motes: Mote[] = Array.from({ length: moteCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.55,
      vx: (Math.random() - 0.5) * 0.16,
      vy: -(Math.random() * 0.2 + 0.08),
      alpha: Math.random() * 0.34 + 0.1,
      phase: Math.random() * Math.PI * 2,
    }))

    const embers: Ember[] = []
    let nextBurst = 400
    let rafId = 0
    let lastTime = performance.now()
    let paused = false

    const spawnGoldBurst = () => {
      const cx = width * (0.18 + Math.random() * 0.64)
      const cy = height * (0.14 + Math.random() * 0.32)
      const count = isLowPower ? 18 : 28
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18
        const speed = 1.1 + Math.random() * 2.4
        embers.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 48 + Math.random() * 30,
          color: CELEBRATION_GOLD[i % CELEBRATION_GOLD.length],
          size: 1.1 + Math.random() * 1.3,
        })
      }
    }

    if (reducedMotion) {
      ctx.clearRect(0, 0, width, height)
      for (const m of motes) {
        ctx.beginPath()
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(217, 184, 120, ${m.alpha})`
        ctx.fill()
      }
      window.addEventListener('resize', resize)
      return () => window.removeEventListener('resize', resize)
    }

    const tick = (now: number) => {
      if (paused) return
      const dt = Math.min(now - lastTime, 48)
      lastTime = now
      const factor = dt / 16.667

      ctx.clearRect(0, 0, width, height)

      // Subtle rising warm dust motes
      for (const m of motes) {
        m.phase += 0.015 * factor
        m.x += (m.vx + Math.sin(m.phase) * 0.08) * factor
        m.y += m.vy * factor
        if (m.y < -8) {
          m.y = height + 8
          m.x = Math.random() * width
        }
        if (m.x < -8) m.x = width + 8
        if (m.x > width + 8) m.x = -8

        const twinkle = m.alpha * (0.7 + 0.3 * Math.sin(m.phase * 1.4))
        ctx.beginPath()
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(227, 196, 133, ${twinkle})`
        ctx.fill()
      }

      // Gentle celebration gold bursts only when triggered
      if (boostRef.current) {
        nextBurst -= dt
        if (nextBurst <= 0 && embers.length < 120) {
          spawnGoldBurst()
          nextBurst = 650 + Math.random() * 550
        }
      }

      for (let i = embers.length - 1; i >= 0; i--) {
        const s = embers[i]
        s.life += factor
        s.x += s.vx * factor
        s.y += s.vy * factor
        s.vy += 0.025 * factor
        s.vx *= 0.98
        s.vy *= 0.98
        const alpha = Math.max(0, 1 - s.life / s.maxLife)

        if (s.life >= s.maxLife) {
          embers.splice(i, 1)
          continue
        }

        ctx.globalAlpha = alpha
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2)
        ctx.fillStyle = s.color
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
      <div className="paper-backdrop" />
      <div className="paper-grain" />
      <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full" />
    </div>
  )
}
