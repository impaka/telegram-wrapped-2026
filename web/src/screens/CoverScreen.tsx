import { motion, useReducedMotion } from 'framer-motion'
import { HeroPlane } from '../components/Logo'
import { EASE } from '../components/motion'
import type { ScreenProps } from './types'

export function CoverScreen({ stats, user, total, hasProgress, onStart }: ScreenProps) {
  const reduced = useReducedMotion()
  const firstName = user.firstName?.trim()

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.08 } },
  }
  const item = {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
  }

  return (
    <div className="flex min-h-full flex-col px-6 pb-5 pt-2">
      <motion.div
        className="flex flex-col items-center text-center"
        variants={container}
        initial={reduced ? false : 'hidden'}
        animate="show"
      >
        <motion.p variants={item} className="kicker mt-1">
          Личное издание · {stats.generatedAt.slice(0, 4)}
        </motion.p>

        <motion.h1
          variants={item}
          className="serif mt-4 text-[clamp(41px,12.6vw,57px)] font-light leading-[0.97] tracking-[-0.02em]"
        >
          <span className="block text-ink">Твой</span>
          <span className="gold-text block shimmer">Telegram</span>
          <span className="block text-ink">
            в <span className="italic">2026</span> году
          </span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-4 max-w-[285px] text-[12.5px] leading-[1.65] text-ink-soft"
        >
          {firstName ? `${firstName}, ` : ''}год остался в сообщениях. Пришло время
          вспомнить, каким он был.
        </motion.p>
      </motion.div>

      <HeroPlane className="my-auto py-5" />

      <motion.div
        initial={reduced ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.6, ease: EASE }}
        className="space-y-2.5"
      >
        <button type="button" className="gold-button" onClick={() => onStart(hasProgress ? 'continue' : 'start')}>
          <span>{hasProgress ? 'Продолжить путешествие' : 'Начать путешествие'}</span>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M4 12h15M13.5 6l6 6-6 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        {hasProgress ? (
          <button type="button" className="ghost-button" onClick={() => onStart('start')}>
            Посмотреть с начала
          </button>
        ) : (
          <p className="pt-1 text-center text-[9px] uppercase tracking-[0.24em] text-ink-faint">
            {total} глав · около 3 минут · только для тебя
          </p>
        )}
      </motion.div>
    </div>
  )
}
