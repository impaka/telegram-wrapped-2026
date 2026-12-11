import { DisplayNumber } from '../components/DisplayNumber'
import { ScreenFrame } from '../components/ScreenFrame'
import { Reveal } from '../components/motion'
import { formatDayMonth, formatNumber, plural } from '../statistics/format'
import type { ScreenProps } from './types'

export function RecordsScreen({ stats, skipSignal, index, total }: ScreenProps) {
  const [year, month, day] = stats.records.busiestDay.date.split('-').map(Number)
  const busiestDate = formatDayMonth(day || 1, (month || 1) - 1)

  const records = [
    {
      label: 'Самый длинный период без сообщений',
      value: stats.records.longestSilenceDays,
      unit: plural(stats.records.longestSilenceDays, 'день', 'дня', 'дней'),
      note: `${year || 2026} · тишина, которая тоже история`,
    },
    {
      label: 'Самый активный день',
      value: busiestDate,
      unit: `${formatNumber(stats.records.busiestDay.count)} сообщений`,
      note: 'один день, который запомнился больше других',
      accent: true,
    },
    {
      label: 'Самая длинная серия',
      value: stats.records.longestStreakDays,
      unit: plural(stats.records.longestStreakDays, 'день', 'дня', 'дней'),
      note: 'подряд ты возвращался в Telegram',
    },
    {
      label: 'Удалённые сообщения',
      value: stats.records.deletedMessages,
      unit: plural(stats.records.deletedMessages, 'сообщение', 'сообщения', 'сообщений'),
      note: 'то, что осталось между строк',
    },
  ]

  return (
    <ScreenFrame
      kicker="Крайности"
      index={index}
      total={total}
      title="Рекорды года"
      intro="В году были и громкие дни, и долгие паузы. Вот его крайние точки."
    >
      <div className="mt-2">
        {records.map((record, i) => (
          <Reveal key={record.label} delay={0.06 + i * 0.07}>
            <div
              className={`flex items-start justify-between gap-4 border-b border-[var(--line-faint)] py-4 ${
                record.accent ? 'relative' : ''
              }`}
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="w-4 text-[9px] tabular text-ink-faint">0{i + 1}</span>
                  <span className="text-[11.5px] leading-snug text-ink-soft">{record.label}</span>
                </div>
                <div className="mt-1 pl-6 text-[9.5px] leading-relaxed text-ink-faint">{record.note}</div>
              </div>
              <div className="shrink-0 text-right">
                <div
                  className={`serif leading-none tracking-[-0.01em] ${
                    record.accent ? 'gold-text text-[24px]' : 'text-ink text-[27px]'
                  }`}
                >
                  {typeof record.value === 'number' ? (
                    <DisplayNumber value={record.value} skipSignal={skipSignal} />
                  ) : (
                    record.value
                  )}
                </div>
                <div className="mt-1.5 max-w-[110px] text-[8px] uppercase leading-tight tracking-[0.12em] text-ink-faint">
                  {record.unit}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.38} className="mt-auto pt-6">
        <p className="text-center text-[9.5px] leading-relaxed tracking-wide text-ink-faint">
          В среднем ты писал каждые несколько часов —
          <br />
          даже когда казалось, что год прошёл мимо.
        </p>
      </Reveal>
    </ScreenFrame>
  )
}
