import { motion } from 'framer-motion'
import { cn } from './utils'

interface ProgressRailProps {
  total: number
  active: number
  maxVisited: number
  onSelect: (index: number) => void
}

export function ProgressRail({ total, active, maxVisited, onSelect }: ProgressRailProps) {
  return (
    <div className="relative z-20 shrink-0 px-5 pb-1 pt-1">
      <div className="flex gap-[3px]">
        {Array.from({ length: total }, (_, i) => {
          const isActive = i === active
          const isVisited = i < active || i <= maxVisited
          const canGo = i <= maxVisited && i !== active
          return (
            <button
              key={i}
              type="button"
              disabled={!canGo}
              aria-label={`Экран ${i + 1}`}
              onClick={() => onSelect(i)}
              className={cn(
                'relative h-[2px] flex-1 overflow-hidden rounded-full transition-opacity',
                canGo ? 'cursor-pointer' : 'cursor-default',
              )}
              style={{ background: 'var(--line-faint)' }}
            >
              {isVisited ? (
                <motion.span
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: isActive
                      ? 'linear-gradient(90deg, var(--gold-bright), var(--gold))'
                      : 'color-mix(in srgb, var(--gold) 46%, transparent)',
                    boxShadow: isActive ? '0 0 10px var(--glow)' : undefined,
                  }}
                  initial={false}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                />
              ) : null}
            </button>
          )
        })}
      </div>
    </div>
  )
}
