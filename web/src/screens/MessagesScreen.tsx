import { DisplayNumber } from '../components/DisplayNumber'
import { ScreenFrame } from '../components/ScreenFrame'
import { Reveal } from '../components/motion'
import { StatTile } from '../components/StatTile'
import { formatNumber } from '../statistics/format'
import type { ScreenProps } from './types'

export function MessagesScreen({ stats, skipSignal, index, total }: ScreenProps) {
  const max = Math.max(...stats.messages.monthly.map((m) => m.value))
  const peak = stats.messages.monthly[stats.activity.peakMonthIndex]
  const ratio = stats.messages.sent >= stats.messages.received

  return (
    <ScreenFrame
      kicker="Слово за слово"
      index={index}
      total={total}
      title="Сообщения"
      intro="Целый год разговоров, шуток и коротких «ты тут?»."
    >
      <Reveal className="flex flex-col items-center pt-1 text-center" delay={0.05}>
        <div className="kicker mb-3">Отправлено за год</div>
        <div className="display-number text-[clamp(58px,18.5vw,86px)]">
          <DisplayNumber value={stats.messages.sent} skipSignal={skipSignal} />
        </div>
        <div className="mt-4 h-px w-12 bg-[var(--line-strong)]" />
        <p className="mt-4 max-w-[280px] text-[12px] leading-relaxed text-ink-soft">
          {ratio ? 'Ты чаще писал, чем отвечал.' : 'Ты больше читал, чем писал — и это тоже стиль.'}{' '}
          В среднем — <span className="text-ink">{formatNumber(stats.messages.averagePerDay)}</span> в день.
        </p>
      </Reveal>

      <Reveal delay={0.18} className="mt-7">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[8.5px] uppercase tracking-[0.2em] text-ink-faint">Ритм года</span>
          <span className="text-[9px] uppercase tracking-[0.14em] text-gold/80">
            пик · {stats.messages.peakMonth}
          </span>
        </div>
        <div className="flex h-[74px] items-end gap-[5px]">
          {stats.messages.monthly.map((month, i) => {
            const height = Math.max(10, (month.value / max) * 100)
            const isPeak = i === stats.activity.peakMonthIndex
            return (
              <div key={month.month} className="relative flex h-full flex-1 items-end">
                <div
                  className="w-full rounded-t-[2px]"
                  style={{
                    height: `${height}%`,
                    background: isPeak
                      ? 'linear-gradient(180deg, var(--plane-1), var(--gold) 45%, var(--bronze))'
                      : 'linear-gradient(180deg, color-mix(in srgb, var(--gold) 36%, transparent), color-mix(in srgb, var(--bronze) 14%, transparent))',
                    boxShadow: isPeak ? '0 0 18px var(--glow)' : undefined,
                    transition: 'height 900ms cubic-bezier(0.22,1,0.36,1)',
                  }}
                />
              </div>
            )
          })}
        </div>
        <div className="mt-2 flex justify-between text-[8px] uppercase tracking-[0.1em] text-ink-faint">
          <span>Янв</span>
          <span>Июн</span>
          <span>Дек</span>
        </div>
        {peak ? (
          <div className="mt-3 text-center text-[10px] tracking-wide text-ink-faint">
            В {stats.messages.peakMonth.toLowerCase()} ты написал{' '}
            <span className="text-gold">{formatNumber(peak.value)}</span> сообщений
          </div>
        ) : null}
      </Reveal>

      <div className="mt-auto grid grid-cols-2 gap-2.5 pt-6">
        <Reveal delay={0.28}>
          <StatTile label="Получено" value={<DisplayNumber value={stats.messages.received} skipSignal={skipSignal} />} hint="сообщений" />
        </Reveal>
        <Reveal delay={0.34}>
          <StatTile
            label="Темп"
            value={<DisplayNumber value={stats.messages.averagePerDay} skipSignal={skipSignal} />}
            hint="сообщений в день"
            accent
          />
        </Reveal>
      </div>
    </ScreenFrame>
  )
}
