import { ScreenFrame } from '../components/ScreenFrame'
import { Reveal } from '../components/motion'
import { LazyHourlyChart } from '../charts/lazy'
import { PERIOD_LABEL, PERIOD_SENTENCE } from '../statistics/generate'
import { formatHour } from '../statistics/format'
import type { ScreenProps } from './types'

export function TimeOfDayScreen({ stats, index, total }: ScreenProps) {
  const hourly = stats.activity.hourly
  const totalMessages = hourly.reduce((a, b) => a + b, 0) || 1
  const bucket = (hours: number[]) => Math.round((hours.reduce((a, h) => a + hourly[h], 0) / totalMessages) * 100)

  const buckets = [
    { key: 'morning', label: 'Утро', range: '05–11', value: bucket([5, 6, 7, 8, 9, 10, 11]) },
    { key: 'day', label: 'День', range: '12–17', value: bucket([12, 13, 14, 15, 16, 17]) },
    { key: 'evening', label: 'Вечер', range: '18–22', value: bucket([18, 19, 20, 21, 22]) },
    { key: 'night', label: 'Ночь', range: '23–04', value: bucket([23, 0, 1, 2, 3, 4]) },
  ]

  return (
    <ScreenFrame
      kicker="Ритм дня"
      index={index}
      total={total}
      title="Твой час"
      intro={PERIOD_SENTENCE[stats.activity.peakPeriod]}
    >
      <Reveal className="mt-1">
        <div className="flex items-end gap-3">
          <span className="display-number text-[clamp(72px,23vw,96px)]">
            {formatHour(stats.activity.peakHour)}
          </span>
          <span className="mb-2 flex flex-col gap-1">
            <span className="text-[9px] uppercase tracking-[0.2em] text-ink-faint">пик</span>
            <span className="pill !py-1 text-gold">{PERIOD_LABEL[stats.activity.peakPeriod]}</span>
          </span>
        </div>
        <p className="mt-2 text-[11px] text-ink-soft">
          В этот час ты чаще всего открывал Telegram.
        </p>
      </Reveal>

      <Reveal delay={0.14} className="mt-4">
        <LazyHourlyChart hourly={hourly} />
      </Reveal>

      <Reveal delay={0.24} className="mt-auto pt-5">
        <div className="flex h-[6px] gap-[3px] overflow-hidden rounded-full">
          {buckets.map((b) => (
            <div
              key={b.key}
              className="h-full transition-all duration-700"
              style={{
                flexGrow: Math.max(b.value, 6),
                background:
                  b.key === stats.activity.peakPeriod
                    ? 'linear-gradient(90deg, var(--gold-bright), var(--gold))'
                    : 'var(--line)',
                boxShadow: b.key === stats.activity.peakPeriod ? '0 0 12px var(--glow)' : undefined,
              }}
            />
          ))}
        </div>
        <div className="mt-3 grid grid-cols-4">
          {buckets.map((b) => (
            <div key={b.key} className="flex flex-col items-center gap-1 text-center">
              <span
                className={`text-[9px] uppercase tracking-[0.1em] ${
                  b.key === stats.activity.peakPeriod ? 'text-gold' : 'text-ink-faint'
                }`}
              >
                {b.label}
              </span>
              <span className="serif text-[20px] leading-none text-ink">
                {b.value}
                <span className="text-[11px] text-ink-faint">%</span>
              </span>
              <span className="text-[7.5px] tracking-[0.1em] text-ink-faint/70">{b.range}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </ScreenFrame>
  )
}
