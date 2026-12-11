import { ScreenFrame } from '../components/ScreenFrame'
import { Reveal } from '../components/motion'
import type { ScreenProps } from './types'

export function ComparisonScreen({ stats, index, total }: ScreenProps) {
  const headline = stats.comparisons[0]

  return (
    <ScreenFrame
      kicker="Сравнение"
      index={index}
      total={total}
      title="Как это выглядит со стороны"
      intro="Мы сравнили твой год с условным портретом участника Wrapped. Это игра — не данные других людей."
    >
      <Reveal className="mt-2 rounded-[20px] border border-[var(--line)] bg-[var(--surface)] p-4">
        <p className="text-[13px] leading-relaxed text-ink-soft">
          Ты отправлял больше сообщений, чем{' '}
          <span className="serif text-[30px] leading-none text-gold">{headline.percentile}%</span>{' '}
          участников Wrapped.
        </p>
      </Reveal>

      <div className="mt-4 space-y-4">
        {stats.comparisons.map((item, i) => (
          <Reveal key={item.key} delay={0.1 + i * 0.06}>
            <div>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[11px] text-ink-soft">{item.label}</span>
                <span className="serif text-[25px] leading-none text-ink">
                  {item.percentile}
                  <span className="text-[13px] text-gold">%</span>
                </span>
              </div>
              <div className="mt-2 h-[3px] overflow-hidden rounded-full bg-[var(--line-faint)]">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${Math.max(3, item.percentile)}%`,
                    background: 'linear-gradient(90deg, var(--bronze), var(--gold-bright))',
                    boxShadow: '0 0 10px var(--glow)',
                    transition: 'width 1100ms cubic-bezier(0.22,1,0.36,1)',
                  }}
                />
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[8.5px] uppercase tracking-[0.12em] text-ink-faint">
                <span>{item.value}</span>
                <span>{item.note}</span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.4} className="mt-auto pt-5">
        <p className="text-[9px] leading-[1.6] text-ink-faint">
          Сравнение является игровой условной категорией и рассчитано по
          демонстрационной модели, а не по реальным данным других пользователей.
        </p>
      </Reveal>
    </ScreenFrame>
  )
}
