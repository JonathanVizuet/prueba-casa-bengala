import { renderHook, act } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { useCountdown } from '../hooks/useCountdown'

vi.mock('../config/event.config', () => ({
  EVENT_CONFIG: {
    countdown: {
      durationMs: 5000,
      expirationMessage: 'El periodo de registro ha cerrado.',
    },
  },
}))

describe('useCountdown', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('should initialize with correct remaining time', () => {
    const { result } = renderHook(() => useCountdown())
    expect(result.current.remainingMs).toBe(5000)
  })

  it('should not be expired initially', () => {
    const { result } = renderHook(() => useCountdown())
    expect(result.current.isExpired).toBe(false)
  })

  it('should return formatted time as two-digit strings', () => {
    const { result } = renderHook(() => useCountdown())
    expect(result.current.formatted.hours).toBe('00')
    expect(result.current.formatted.minutes).toBe('00')
    expect(result.current.formatted.seconds).toBe('05')
  })

  it('should expire after duration completes', () => {
    const { result } = renderHook(() => useCountdown())
    act(() => vi.advanceTimersByTime(5000))
    expect(result.current.isExpired).toBe(true)
    expect(result.current.remainingMs).toBe(0)
  })
})