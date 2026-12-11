import { useId } from 'react'
import { PlaneMark } from './Logo'
import { cn } from './utils'

export function Seal({
  size = 176,
  monogram,
  caption = 'TELEGRAM WRAPPED · 2026 · ЛИЧНОЕ ИЗДАНИЕ',
  className,
}: {
  size?: number
  monogram?: string
  caption?: string
  className?: string
}) {
  const id = useId().replace(/:/g, '')
  const radius = size / 2 - 12
  return (
    <div className={cn('relative', className)} style={{ width: size, height: size }}>
      <div
        className="absolute inset-3 rounded-full blur-2xl"
        style={{ background: 'radial-gradient(circle, var(--glow), transparent 68%)' }}
      />
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="relative" aria-hidden>
        <defs>
          <path
            id={`seal-path-${id}`}
            d={`M ${size / 2} ${size / 2} m -${radius} 0 a ${radius} ${radius} 0 1 1 ${radius * 2} 0 a ${radius} ${radius} 0 1 1 -${radius * 2} 0`}
            fill="none"
          />
          <linearGradient id={`seal-gold-${id}`} x1="0" y1="0" x2={size} y2={size}>
            <stop stopColor="var(--gold-bright)" />
            <stop offset="0.5" stopColor="var(--gold)" />
            <stop offset="1" stopColor="var(--bronze)" />
          </linearGradient>
          <radialGradient id={`seal-core-${id}`} cx="35%" cy="28%" r="80%">
            <stop stopColor="var(--surface-strong)" />
            <stop offset="0.62" stopColor="var(--surface)" />
            <stop offset="1" stopColor="transparent" />
          </radialGradient>
        </defs>

        <circle cx={size / 2} cy={size / 2} r={radius + 9} fill="none" stroke="var(--line)" strokeWidth="0.8" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#seal-gold-${id})`}
          strokeWidth="1"
          opacity="0.75"
          strokeDasharray="1 4"
        />
        <circle cx={size / 2} cy={size / 2} r={radius - 14} fill={`url(#seal-core-${id})`} stroke="var(--line-faint)" strokeWidth="0.8" />

        <text fill="var(--ink-faint)" fontSize={size * 0.042} letterSpacing={size * 0.017} fontFamily="Inter Variable, sans-serif">
          <textPath href={`#seal-path-${id}`} startOffset="3%">
            {caption}
          </textPath>
        </text>

        {Array.from({ length: 8 }, (_, i) => {
          const angle = (i * Math.PI) / 4
          const r = radius - 14
          const x = size / 2 + Math.cos(angle) * r
          const y = size / 2 + Math.sin(angle) * r
          return <circle key={i} cx={x} cy={y} r="1" fill="var(--gold)" opacity={i % 2 ? 0.25 : 0.55} />
        })}
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {monogram ? (
          <span className="serif gold-text text-[clamp(42px,13vw,58px)] leading-none tracking-[-0.02em]">
            {monogram}
          </span>
        ) : (
          <span className="text-gold">
            <PlaneMark size={size * 0.28} />
          </span>
        )}
        <span className="mt-2 text-[8px] uppercase tracking-[0.34em] text-ink-faint">TWENTY TWENTY-SIX</span>
      </div>
    </div>
  )
}
