import { ScreenFrame } from '../components/ScreenFrame'
import { Reveal } from '../components/motion'
import { Seal } from '../components/Seal'
import type { ScreenProps } from './types'

export function CharacterScreen({ stats, index, total }: ScreenProps) {
  return (
    <ScreenFrame
      kicker="Персональный итог"
      index={index}
      total={total}
      title="Твой характер"
      align="center"
    >
      <Reveal className="mt-1 flex justify-center">
        <Seal size={154} />
      </Reveal>

      <Reveal delay={0.16} className="mt-4">
        <h2 className="serif gold-text mx-auto max-w-[310px] text-[clamp(28px,8.6vw,38px)] leading-[1.08] tracking-[-0.01em]">
          {stats.character.title}
        </h2>
        <p className="mx-auto mt-3 max-w-[300px] text-[11.5px] leading-[1.7] text-ink-soft">
          {stats.character.description}
        </p>
      </Reveal>

      <Reveal delay={0.28} className="mt-5 w-full">
        <div className="space-y-[11px] rounded-[20px] border border-[var(--line-faint)] bg-[var(--surface)] p-4 text-left">
          {stats.character.traits.map((trait, i) => (
            <div key={trait.label}>
              <div className="mb-1.5 flex items-center justify-between text-[9.5px]">
                <span className="text-ink-soft">{trait.label}</span>
                <span className="tabular text-ink-faint">{trait.value}</span>
              </div>
              <div className="h-[2px] overflow-hidden rounded-full bg-[var(--line-faint)]">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${Math.max(4, trait.value)}%`,
                    background: 'linear-gradient(90deg, var(--bronze), var(--gold))',
                    transition: `width 900ms cubic-bezier(0.22,1,0.36,1) ${i * 80}ms`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.42} className="mt-auto pt-4">
        <p className="text-[9px] uppercase tracking-[0.2em] text-ink-faint">
          Звание определено по {stats.messages.sent >= 10000 ? 'твоему году' : 'твоим привычкам'}
        </p>
      </Reveal>
    </ScreenFrame>
  )
}
