import { useEffect, useState } from 'react'

interface CountdownState {
  reached: boolean
  days: number
  hours: number
  minutes: number
  seconds: number
}

function getTargetTimestamp(year: number): number {
  return new Date(year, 0, 1, 0, 0, 0).getTime()
}

function computeRemaining(target: number): CountdownState {
  const diff = target - Date.now()
  if (diff <= 0) {
    return { reached: true, days: 0, hours: 0, minutes: 0, seconds: 0 }
  }
  const totalSeconds = Math.floor(diff / 1000)
  return {
    reached: false,
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  }
}

export function useCountdown(year = 2027): CountdownState {
  const target = getTargetTimestamp(year)
  const [state, setState] = useState<CountdownState>(() => computeRemaining(target))

  useEffect(() => {
    const id = window.setInterval(() => {
      const next = computeRemaining(target)
      setState(next)
      if (next.reached) {
        window.clearInterval(id)
      }
    }, 1000)
    return () => window.clearInterval(id)
  }, [target])

  return state
}
