import { DisplayNumber } from '../components/DisplayNumber'
import { ScreenFrame } from '../components/ScreenFrame'
import { Reveal } from '../components/motion'
import { RingChart } from '../charts/RingChart'
import { formatNumber } from '../statistics/format'
import type { ScreenProps } from './types'

export function SilentVisitsScreen({ stats, skipSignal, index, total }: ScreenProps) {
  return (
    <ScreenFrame
      kicker="Тихие визиты"
      index={index}
      total={total}
      title={
        <>
          Ты просто
          <br />
          <span className="italic text-gold">проверял</span>
        </>
      }
      intro="Заходил, читал, наблюдал — и не всегда отвечал."
    >
      <Reveal className="mt-2">
        <div className="kicker mb-3">Заходов в приложение</div>
        <div className="display-number text-[clamp(72px,22vw,92px)]">
          <DisplayNumber value={stats.visits.total} skipSignal={skipSignal} />
        </div>
      </Reveal>

      <Reveal delay={0.15} className="mt-7">
        <div className="flex items-center gap-5 rounded-[22px] border border-[var(--line-faint)] bg-[var(--surface)] p-4">
          <RingChart percent={stats.visits.silentPercent} size={132} stroke={2.5}>
            <span className="serif text-[30px] leading-none text-ink">
              <DisplayNumber value={stats.visits.silentPercent} skipSignal={skipSignal} />
              <span className="text-[16px] text-gold">%</span>
            </span>
            <span className="mt-1 text-[7.5px] uppercase tracking-[0.16em] text-ink-faint">без слов</span>
          </RingChart>

          <div className="min-w-0 flex-1 space-y-3">
            <div>
              <div className="text-[9px] uppercase tracking-[0.16em] text-ink-faint">Молчаливых визитов</div>
              <div className="serif mt-1 text-[30px] leading-none text-ink">
                <DisplayNumber value={stats.visits.silent} skipSignal={skipSignal} />
              </div>
            </div>
            <div className="h-px bg-[var(--line-faint)]" />
            <p className="text-[11px] leading-relaxed text-ink-soft">
              Ты открывал Telegram, чтобы просто быть в курсе. Это не отсутствие —
              это внимание.
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.3} className="mt-auto pt-8">
        <div className="relative pl-5">
          <span className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-[var(--gold)] to-transparent opacity-60" />
          <p className="serif text-[24px] italic leading-[1.25] text-ink-soft">
            «Иногда просто посмотреть — тоже план».
          </p>
          <p className="mt-3 text-[10px] uppercase tracking-[0.18em] text-ink-faint">
            {formatNumber(stats.visits.total - stats.visits.silent)} раз ты всё-таки написал
          </p>
        </div>
      </Reveal>
    </ScreenFrame>
  )
}
