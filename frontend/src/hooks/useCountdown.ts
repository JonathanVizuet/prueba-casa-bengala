import { useState, useEffect, useRef } from 'react'
import { EVENT_CONFIG } from '../config/event.config'

interface CountdownFormatted {
  hours: string
  minutes: string
  seconds: string
}

export interface CountdownState {
  remainingMs: number
  isExpired: boolean
  formatted: CountdownFormatted
}

function formatTwoDigits(n: number): string {
  return String(n).padStart(2, '0')
}

function msToFormatted(ms: number): CountdownFormatted {
  const totalSeconds = Math.floor(ms / 1000)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return {
    hours: formatTwoDigits(hours),
    minutes: formatTwoDigits(minutes),
    seconds: formatTwoDigits(seconds),
  }
}

export function useCountdown(): CountdownState {
  const { durationMs } = EVENT_CONFIG.countdown

  const [remainingMs, setRemainingMs] = useState<number>(durationMs)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (remainingMs <= 0) return

    intervalRef.current = setInterval(() => {
      setRemainingMs(prev => {
        if (prev <= 1000) {
          clearInterval(intervalRef.current!)
          return 0
        }
        return prev - 1000
      })
    }, 1000)

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  return {
    remainingMs,
    isExpired: remainingMs === 0,
    formatted: msToFormatted(remainingMs),
  }
}