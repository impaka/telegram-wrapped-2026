import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { formatNumber } from '../statistics/format'
import { cn } from './utils'

interface DisplayNumberProps {
  value: number
  format?: (value: number) => string
  duration?: number
  delay?: number
  className?: string
  skipSignal?: number
  suffix?: string
}

export function DisplayNumber({
  value,
  format = formatNumber,
  duration = 1500,
  delay = 0,
  className,
  skipSignal = 0,
  suffix,
}: DisplayNumberProps) {
  const reduced = useReducedMotion()
  const [display, setDisplay] = useState(reduced ? value : 0)
  const frame = useRef<number>(0)

  useEffect(() => {
    if (reduced) {
      setDisplay(value)
      return
    }
    let start: number | null = null
    let mounted = true
    const timeout = window.setTimeout(() => {
      const step = (timestamp: number) => {
        if (!mounted) return
        if (start === null) start = timestamp
        const progress = Math.min(1, (timestamp - start) / duration)
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
        setDisplay(value * eased)
        if (progress < 1) frame.current = requestAnimationFrame(step)
        else setDisplay(value)
      }
      frame.current = requestAnimationFrame(step)
    }, delay * 1000)

    return () => {
      mounted = false
      window.clearTimeout(timeout)
      cancelAnimationFrame(frame.current)
    }
  }, [value, duration, delay, reduced])

  useEffect(() => {
    if (skipSignal > 0) setDisplay(value)
  }, [skipSignal, value])

  return (
    <span className={cn('tabular', className)}>
      {format(display)}
      {suffix ? <span className="display-number-suffix">{suffix}</span> : null}
    </span>
  )
}

export function DisplayFraction({
  value,
  digits = 1,
  className,
  skipSignal,
  suffix,
}: {
  value: number
  digits?: number
  className?: string
  skipSignal?: number
  suffix?: string
}) {
  return (
    <DisplayNumber
      value={value}
      format={(v) => v.toFixed(digits).replace('.', ',')}
      className={className}
      skipSignal={skipSignal}
      suffix={suffix}
    />
  )
}
