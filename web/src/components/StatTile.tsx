import type { ReactNode } from 'react'
import { cn } from './utils'

export function StatTile({
  label,
  value,
  hint,
  icon,
  className,
  accent,
}: {
  label: string
  value: ReactNode
  hint?: string
  icon?: ReactNode
  className?: string
  accent?: boolean
}) {
  return (
    <div
      className={cn(
        'flex flex-col justify-between gap-3 rounded-[18px] border p-3.5',
        accent
          ? 'border-[var(--line-strong)] bg-[var(--surface-strong)]'
          : 'border-[var(--line-faint)] bg-[var(--surface)]',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[8.5px] uppercase tracking-[0.18em] text-ink-faint">{label}</span>
        {icon ? <span className="text-gold/70">{icon}</span> : null}
      </div>
      <div>
        <div className="serif text-[clamp(22px,6.4vw,30px)] leading-none tracking-[-0.02em] text-ink">
          {value}
        </div>
        {hint ? <div className="mt-1.5 text-[10px] leading-snug text-ink-faint">{hint}</div> : null}
      </div>
    </div>
  )
}

export function KeyValueRow({
  label,
  value,
  note,
}: {
  label: string
  value: ReactNode
  note?: string
}) {
  return (
    <div className="flex items-baseline justify-between gap-5 border-b border-[var(--line-faint)] py-3.5 last:border-b-0">
      <div>
        <div className="text-[12px] text-ink-soft">{label}</div>
        {note ? <div className="mt-0.5 text-[10px] text-ink-faint">{note}</div> : null}
      </div>
      <div className="serif text-[24px] leading-none tracking-[-0.01em] text-ink">{value}</div>
    </div>
  )
}
