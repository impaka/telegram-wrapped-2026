import { ChevronLeft, ChevronRight } from './Icons'
import { cn } from './utils'

interface FooterNavProps {
  index: number
  total: number
  onPrev: () => void
  onNext: () => void
  canSkip?: boolean
  onSkip?: () => void
  prevDisabled?: boolean
  nextHidden?: boolean
}

export function FooterNav({
  index,
  total,
  onPrev,
  onNext,
  canSkip,
  onSkip,
  prevDisabled,
  nextHidden,
}: FooterNavProps) {
  return (
    <div className="relative z-30 shrink-0 px-5 pb-1 safe-bottom">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onPrev}
          disabled={prevDisabled}
          aria-label="Предыдущий экран"
          className="icon-button"
        >
          <ChevronLeft size={17} />
        </button>

        <div className="flex min-w-0 flex-1 flex-col items-center justify-center">
          <span className="text-[10.5px] tabular tracking-[0.28em] text-ink-faint">
            {String(index + 1).padStart(2, '0')} <span className="mx-1 opacity-50">/</span>{' '}
            {String(total).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={onSkip}
            className={cn(
              'mt-1 text-[9px] uppercase tracking-[0.22em] transition-opacity duration-300',
              canSkip ? 'text-gold/70 opacity-100' : 'pointer-events-none opacity-0',
            )}
            tabIndex={canSkip ? 0 : -1}
          >
            Пропустить анимацию
          </button>
        </div>

        <button
          type="button"
          onClick={onNext}
          aria-label="Следующий экран"
          className={cn(
            'icon-button text-gold',
            nextHidden && 'pointer-events-none opacity-0',
          )}
        >
          <ChevronRight size={17} />
        </button>
      </div>
    </div>
  )
}
