import { DisplayNumber } from '../components/DisplayNumber'
import { ScreenFrame } from '../components/ScreenFrame'
import { Reveal } from '../components/motion'
import { StatTile } from '../components/StatTile'
import { Grid, MessageCircle, TelegramGlyph, Users } from '../components/Icons'
import { formatNumber } from '../statistics/format'
import type { ScreenProps } from './types'

export function SocialScreen({ stats, skipSignal, index, total }: ScreenProps) {
  return (
    <ScreenFrame
      kicker="Люди"
      index={index}
      total={total}
      title="Круг общения"
      intro="Чаты, каналы и лица, которые были рядом весь год."
    >
      <Reveal className="relative mt-2 overflow-hidden rounded-[24px] border border-[var(--line)] bg-[var(--surface)] p-5">
        <svg className="pointer-events-none absolute right-0 top-0 h-full w-2/3 opacity-40" viewBox="0 0 220 200" fill="none" aria-hidden>
          <g stroke="var(--line-strong)" strokeWidth="0.6">
            <path d="M30 150 90 96l58 40 42-74M90 96l-8-62M148 136l66 34M148 136l52-104" />
          </g>
          <g fill="var(--gold)">
            <circle cx="90" cy="96" r="2.2" /><circle cx="148" cy="136" r="1.8" /><circle cx="30" cy="150" r="1.4" />
            <circle cx="190" cy="32" r="1.6" /><circle cx="82" cy="34" r="1.2" /><circle cx="214" cy="170" r="1.1" />
          </g>
        </svg>
        <div className="relative">
          <div className="kicker">Собеседники за год</div>
          <div className="display-number mt-2 text-[clamp(62px,19vw,80px)]">
            <DisplayNumber value={stats.social.people} skipSignal={skipSignal} />
          </div>
          <p className="mt-3 max-w-[230px] text-[11.5px] leading-relaxed text-ink-soft">
            Столько человек получили от тебя сообщение в 2026 году.
          </p>
        </div>
      </Reveal>

      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <Reveal delay={0.14}>
          <StatTile
            label="Новые диалоги"
            value={<DisplayNumber value={stats.social.newDialogs} skipSignal={skipSignal} />}
            hint="начатых с нуля"
            icon={<MessageCircle size={15} />}
            accent
          />
        </Reveal>
        <Reveal delay={0.2}>
          <StatTile
            label="Группы"
            value={<DisplayNumber value={stats.social.groups} skipSignal={skipSignal} />}
            hint="активных чатов"
            icon={<Users size={15} />}
          />
        </Reveal>
        <Reveal delay={0.26}>
          <StatTile
            label="Каналы"
            value={<DisplayNumber value={stats.social.channels} skipSignal={skipSignal} />}
            hint="в твоей ленте"
            icon={<TelegramGlyph size={15} />}
          />
        </Reveal>
        <Reveal delay={0.32}>
          <StatTile
            label="Собеседники"
            value={formatNumber(stats.social.people)}
            hint="человек рядом"
            icon={<Grid size={15} />}
          />
        </Reveal>
      </div>

      <Reveal delay={0.4} className="mt-auto pt-5">
        <p className="text-center text-[10px] leading-relaxed tracking-wide text-ink-faint">
          Новый диалог — это всегда немного смелости.
          <br />
          У тебя их было {formatNumber(stats.social.newDialogs)}.
        </p>
      </Reveal>
    </ScreenFrame>
  )
}
