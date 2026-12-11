import { motion, useReducedMotion } from 'framer-motion'
import { EASE } from '../components/motion'
import { ArrowUpRight, Share, Sparkle } from '../components/Icons'
import { Seal } from '../components/Seal'
import type { ScreenProps } from './types'

export function FinalScreen({ stats, index, total, onShare, onReplay, onInvite }: ScreenProps) {
  const reduced = useReducedMotion()

  return (
    <div className="relative flex min-h-full flex-col px-6 pb-5 pt-5 text-center">
      <div className="flex items-center justify-between">
        <span className="kicker">Финал</span>
        <span className="text-[9.5px] tabular tracking-[0.24em] text-ink-faint">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>

      <motion.div
        initial={reduced ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE }}
        className="mt-5"
      >
        <div className="mb-3 flex justify-center text-gold/80">
          <Sparkle size={17} />
        </div>
        <h1 className="serif mx-auto max-w-[320px] text-[clamp(32px,9.2vw,42px)] leading-[1.05] tracking-[-0.01em]">
          Вот таким был
          <br />
          твой <span className="italic text-gold">2026</span>
        </h1>
        <p className="mx-auto mt-3 max-w-[270px] text-[11.5px] leading-relaxed text-ink-soft">
          Спасибо, что был с нами в этом году. Это только начало.
        </p>
      </motion.div>

      <motion.div
        initial={reduced ? false : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.15, ease: EASE }}
        className="my-auto flex justify-center py-3"
      >
        <Seal size={166} />
      </motion.div>

      <div className="space-y-4">
        <div>
          <div className="text-[8.5px] uppercase tracking-[0.24em] text-ink-faint">Твоё звание года</div>
          <h2 className="serif gold-text mx-auto mt-1.5 max-w-[310px] text-[clamp(25px,7.6vw,33px)] leading-tight">
            {stats.character.title}
          </h2>
        </div>

        <div className="grid grid-cols-3 divide-x divide-[var(--line-faint)] rounded-[16px] border border-[var(--line-faint)] bg-[var(--surface)] py-3">
          {stats.highlights.map((highlight) => (
            <div key={highlight.label} className="px-2">
              <div className="serif text-[clamp(18px,5.4vw,24px)] leading-none text-ink">
                {highlight.value}
              </div>
              <div className="mt-1.5 text-[7.5px] uppercase leading-tight tracking-[0.12em] text-ink-faint">
                {highlight.label}
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-2.5 pt-1">
          <button type="button" className="gold-button" onClick={onShare}>
            <Share size={17} />
            <span>Поделиться результатами</span>
          </button>
          <div className="flex gap-2.5">
            <button type="button" className="ghost-button flex-1" onClick={onReplay}>
              Посмотреть ещё раз
            </button>
            <button
              type="button"
              className="ghost-button !w-auto shrink-0 px-5"
              onClick={onInvite}
              aria-label="Пригласить друга"
            >
              <ArrowUpRight size={15} />
              <span>Другу</span>
            </button>
          </div>
        </div>

        <p className="text-[8px] uppercase tracking-[0.2em] text-ink-faint">
          Telegram Wrapped · {stats.isDemo ? 'демонстрационные данные' : 'развлекательная статистика'}
        </p>
      </div>
    </div>
  )
}
