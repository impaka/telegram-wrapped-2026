import { useId } from 'react'
import { useReducedMotion } from 'framer-motion'

interface RingChartProps {
  percent: number
  size?: number
  stroke?: number
  children?: React.ReactNode
  className?: string
}

export function RingChart({ percent, size = 208, stroke = 3, children, className }: RingChartProps) {
  const id = useId().replace(/:/g, '')
  const reduced = useReducedMotion()
  const radius = (size - stroke * 2) / 2
  const circumference = 2 * Math.PI * radius
  const clamped = Math.max(0, Math.min(100, percent))
  const offset = circumference - (clamped / 100) * circumference

  return (
    <div className={className} style={{ width: size, height: size, position: 'relative' }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden>
        <defs>
          <linearGradient id={`ring-gold-${id}`} x1="0" y1="0" x2={size} y2={size} gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--gold-bright)" />
            <stop offset="0.55" stopColor="var(--gold)" />
            <stop offset="1" stopColor="var(--bronze)" />
          </linearGradient>
          <filter id={`ring-glow-${id}`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--line)"
          strokeWidth="1"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius - 8}
          fill="none"
          stroke="var(--line-faint)"
          strokeWidth="1"
          strokeDasharray="1 5"
          opacity="0.8"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#ring-gold-${id})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={reduced ? offset : circumference}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          filter={`url(#ring-glow-${id})`}
          style={
            reduced
              ? undefined
              : {
                  animation: `ring-fill 1.7s cubic-bezier(0.22,1,0.36,1) 0.15s forwards`,
                  ['--ring-target' as string]: String(offset),
                  ['--ring-start' as string]: String(circumference),
                }
          }
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
      <style>{`@keyframes ring-fill { from { stroke-dashoffset: var(--ring-start); } to { stroke-dashoffset: var(--ring-target); } }`}</style>
    </div>
  )
}
