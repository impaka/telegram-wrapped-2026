import type { ReactNode } from 'react'
import { cn } from './utils'

interface ScreenFrameProps {
  kicker: string
  index: number
  total: number
  title?: ReactNode
  intro?: ReactNode
  children: ReactNode
  className?: string
  contentClassName?: string
  align?: 'left' | 'center'
}

export function ScreenFrame({
  kicker,
  index,
  total,
  title,
  intro,
  children,
  className,
  contentClassName,
  align = 'left',
}: ScreenFrameProps) {
  return (
    <div
      className={cn(
        'flex min-h-full flex-col px-6 pb-4 pt-5',
        align === 'center' && 'text-center',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-4">
        <span className="kicker">{kicker}</span>
        <span className="text-[9.5px] tabular tracking-[0.24em] text-ink-faint">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>

      {title ? (
        <div className={cn('mt-6', contentClassName)}>
          <h1 className="serif text-[clamp(30px,8.4vw,40px)] leading-[1.04] tracking-[-0.01em] text-ink">
            {title}
          </h1>
          {intro ? (
            <p className="mt-3 max-w-[310px] text-[13px] leading-relaxed text-ink-soft" style={{ marginInline: align === 'center' ? 'auto' : undefined }}>
              {intro}
            </p>
          ) : null}
        </div>
      ) : null}

      <div className={cn('mt-6 flex flex-1 flex-col', contentClassName)}>{children}</div>
    </div>
  )
}

export function MetricRow({
  label,
  value,
  percent,
  icon,
  delay = 0,
  skipSignal,
}: {
  label: string
  value: string
  percent: number
  icon?: ReactNode
  delay?: number
  skipSignal?: number
}) {
  return (
    <div className="group flex flex-col gap-2 py-[13px]">
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-2.5 text-[12.5px] text-ink-soft">
          {icon ? <span className="text-gold/80">{icon}</span> : null}
          {label}
        </span>
        <span className="serif text-[21px] tabular tracking-[-0.01em] text-ink">{value}</span>
      </div>
      <div className="h-[2px] w-full overflow-hidden rounded-full bg-[var(--line-faint)]">
        <div
          className="h-full rounded-full"
          style={{
            width: `${Math.max(4, Math.min(100, percent))}%`,
            background: 'linear-gradient(90deg, var(--bronze), var(--gold))',
            transition: 'width 1200ms cubic-bezier(0.22,1,0.36,1)',
            transitionDelay: `${delay}ms`,
          }}
          data-skip={skipSignal ? 'true' : undefined}
        />
      </div>
    </div>
  )
}
