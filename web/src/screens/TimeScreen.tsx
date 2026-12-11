import { DisplayNumber } from '../components/DisplayNumber'
import { ScreenFrame } from '../components/ScreenFrame'
import { Reveal } from '../components/motion'
import { RingChart } from '../charts/RingChart'
import { formatDecimal, formatNumber, daysWord, minutesWord } from '../statistics/format'
import type { ScreenProps } from './types'

export function TimeScreen({ stats, skipSignal, index, total }: ScreenProps) {
  return (
    <ScreenFrame
      kicker="Часы и минуты"
      index={index}
      total={total}
      title="Время, проведённое здесь"
      intro="Столько часов твоей жизни прошло в переписках, каналах и любимых чатах."
    >
      <Reveal className="mt-1">
        <div className="flex items-end gap-3">
          <span className="display-number text-[clamp(66px,20vw,90px)]">
            <DisplayNumber value={stats.time.hours} skipSignal={skipSignal} />
          </span>
          <span className="serif mb-2 text-[26px] text-gold">ч</span>
        </div>
        <p className="mt-2 text-[11px] leading-relaxed text-ink-soft">
          Это <span className="text-ink">{formatDecimal(stats.time.days, 1)}</span>{' '}
          {daysWord(Math.round(stats.time.days))} непрерывного времени в приложении.
        </p>
      </Reveal>

      <Reveal delay={0.16} className="mt-8 flex justify-center">
        <RingChart percent={stats.time.ringPercent} size={204} stroke={2.5}>
          <span className="serif text-[52px] leading-none text-ink">
            <DisplayNumber value={stats.time.minutesPerDay} skipSignal={skipSignal} />
          </span>
          <span className="mt-1.5 text-[8px] uppercase tracking-[0.2em] text-ink-faint">
            {minutesWord(stats.time.minutesPerDay)} в день
          </span>
          <span className="mt-2.5 h-px w-8 bg-[var(--line-strong)]" />
        </RingChart>
      </Reveal>

      <Reveal delay={0.3} className="mt-8">
        <div className="grid grid-cols-2 divide-x divide-[var(--line-faint)] rounded-[18px] border border-[var(--line-faint)] bg-[var(--surface)] py-4">
          <div className="px-4 text-center">
            <div className="serif text-[26px] leading-none text-ink">
              {formatDecimal(stats.time.days, 1)}
            </div>
            <div className="mt-2 text-[8px] uppercase tracking-[0.18em] text-ink-faint">дней в году</div>
          </div>
          <div className="px-4 text-center">
            <div className="serif text-[26px] leading-none text-ink">
              {formatNumber(Math.round(stats.time.hours / 52))}
            </div>
            <div className="mt-2 text-[8px] uppercase tracking-[0.18em] text-ink-faint">часов в неделю</div>
          </div>
        </div>
        <p className="mt-4 text-center text-[9.5px] tracking-wide text-ink-faint">
          В среднем это {formatNumber(stats.time.minutesPerDay)} минут каждый день — целый ритуал.
        </p>
      </Reveal>
    </ScreenFrame>
  )
}
