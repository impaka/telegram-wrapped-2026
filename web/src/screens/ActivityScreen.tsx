import { DisplayNumber } from '../components/DisplayNumber'
import { ScreenFrame } from '../components/ScreenFrame'
import { Reveal } from '../components/motion'
import { StatTile } from '../components/StatTile'
import { LazyActivityChart } from '../charts/lazy'
import { formatNumber } from '../statistics/format'
import type { ScreenProps } from './types'

export function ActivityScreen({ stats, skipSignal, index, total }: ScreenProps) {
  const peakMonth = stats.messages.monthly[stats.activity.peakMonthIndex]
  const peakWeekday = stats.activity.weekdays[stats.activity.peakWeekdayIndex]

  return (
    <ScreenFrame
      kicker="Активность"
      index={index}
      total={total}
      title="Твой год в цифрах"
      intro="У года был свой ритм. Вот месяцы, когда ты был особенно на связи."
    >
      <Reveal className="mt-2">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="kicker mb-2">Самый активный месяц</div>
            <div className="serif text-[clamp(30px,9vw,42px)] leading-none text-ink">
              {stats.messages.peakMonth}
            </div>
          </div>
          <div className="text-right">
            <div className="serif gold-text text-[26px] leading-none">
              <DisplayNumber value={peakMonth?.value ?? 0} skipSignal={skipSignal} />
            </div>
            <div className="mt-1.5 text-[8.5px] uppercase tracking-[0.16em] text-ink-faint">сообщений</div>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.12} className="mt-5">
        <LazyActivityChart data={stats.messages.monthly} peakIndex={stats.activity.peakMonthIndex} />
      </Reveal>

      <div className="mt-auto grid grid-cols-2 gap-2.5 pt-5">
        <Reveal delay={0.22}>
          <StatTile
            label="День недели"
            value={stats.activity.peakWeekday}
            hint={`${formatNumber(peakWeekday?.value ?? 0)} сообщений`}
            accent
          />
        </Reveal>
        <Reveal delay={0.28}>
          <StatTile
            label="Пиковый час"
            value={`${String(stats.activity.peakHour).padStart(2, '0')}:00`}
            hint={periodLabel(stats.activity.peakPeriod)}
          />
        </Reveal>
      </div>
    </ScreenFrame>
  )
}

function periodLabel(period: string): string {
  return (
    {
      morning: 'утренний ритм',
      day: 'дневной ритм',
      evening: 'вечерний ритм',
      night: 'ночной ритм',
    }[period] ?? 'твой ритм'
  )
}
