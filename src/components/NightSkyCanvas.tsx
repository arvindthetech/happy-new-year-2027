import { useEffect, useRef } from 'react'

interface Snowflake {
  x: number
  y: number
  r: number
  vx: number
  vy: number
  alpha: number
  gold: boolean
}

interface Spark {
  x: number
  y: number
  vx: number
  vy: number
  alpha: number
  life: number
  maxLife: number
  color: string
  size: number
}

const FIREWORK_COLORS = ['#FFF3C9', '#F5C76B', '#93C5FD', '#C4B5FD', '#FDE68A', '#FFFFFF']

/**
 * Adaptive 60fps canvas sky combining snow, soft gold dust, and subtle background fireworks.
 * Scales particle count down automatically for small screens and honors prefers-reduced-motion.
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

    const flakeCount = reducedMotion ? 16 : isLowPower ? 36 : 64
    const flakes: Snowflake[] = Array.from({ length: flakeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.1 + 0.6,
      vx: (Math.random() - 0.5) * 0.25,
      vy: Math.random() * 0.55 + 0.22,
      alpha: Math.random() * 0.55 + 0.2,
      gold: Math.random() > 0.72,
    }))

    const sparks: Spark[] = []
    let nextBurst = 700
    let rafId = 0
    let lastTime = performance.now()
    let paused = false

    const spawnFirework = () => {
      const cx = width * (0.14 + Math.random() * 0.72)
      const cy = height * (0.12 + Math.random() * 0.36)
      const color = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)]
      const count = isLowPower ? 20 : 32
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14
        const speed = 1.2 + Math.random() * (boostRef.current ? 3.2 : 2.1)
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          life: 0,
          maxLife: 52 + Math.random() * 34,
          color: i % 3 === 0 ? '#FFFFFF' : color,
          size: 1.2 + Math.random() * 1.4,
        })
      }
    }

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height)
      for (const f of flakes) {
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fillStyle = f.gold
          ? `rgba(245, 199, 107, ${f.alpha})`
          : `rgba(241, 245, 249, ${f.alpha * 0.75})`
        ctx.fill()
      }
    }

    if (reducedMotion) {
      drawStatic()
      window.addEventListener('resize', resize)
      return () => window.removeEventListener('resize', resize)
    }

    const tick = (now: number) => {
      if (paused) return
      const dt = Math.min(now - lastTime, 48)
      lastTime = now
      const factor = dt / 16.667

      ctx.clearRect(0, 0, width, height)

      // Falling snow & drifting gold dust
      for (const f of flakes) {
        f.x += f.vx * factor
        f.y += f.vy * factor
        if (f.y > height + 8) {
          f.y = -8
          f.x = Math.random() * width
        }
        if (f.x < -8) f.x = width + 8
        if (f.x > width + 8) f.x = -8

        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fillStyle = f.gold
          ? `rgba(245, 199, 107, ${f.alpha})`
          : `rgba(226, 232, 240, ${f.alpha * 0.75})`
        ctx.fill()
      }

      // Soft fireworks bursts
      nextBurst -= dt
      if (nextBurst <= 0 && sparks.length < 180) {
        spawnFirework()
        nextBurst = boostRef.current ? 460 + Math.random() * 480 : 1850 + Math.random() * 1900
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]
        s.life += factor
        s.x += s.vx * factor
        s.y += s.vy * factor
        s.vy += 0.022 * factor
        s.vx *= 0.985
        s.vy *= 0.985
        s.alpha = Math.max(0, 1 - s.life / s.maxLife)

        if (s.life >= s.maxLife) {
          sparks.splice(i, 1)
          continue
        }

        ctx.globalAlpha = s.alpha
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
      <div className="aurora-layer" />
      <div className="aurora-layer-secondary" />
      <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full" />
    </div>
  )
}
