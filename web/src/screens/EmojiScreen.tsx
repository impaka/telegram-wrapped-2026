import { DisplayNumber } from '../components/DisplayNumber'
import { ScreenFrame } from '../components/ScreenFrame'
import { Reveal } from '../components/motion'
import { formatNumber } from '../statistics/format'
import type { ScreenProps } from './types'

export function EmojiScreen({ stats, skipSignal, index, total }: ScreenProps) {
  const top = stats.emojis.top[0] ?? { emoji: '❤️', count: 0 }
  const max = Math.max(...stats.emojis.top.map((e) => e.count), 1)

  return (
    <ScreenFrame
      kicker="Эмоции"
      index={index}
      total={total}
      title="Эмодзи года"
      intro="Небольшие символы, в которых поместился целый год эмоций."
      align="center"
    >
      <Reveal className="mt-1 flex flex-col items-center">
        <div className="relative flex h-[168px] w-[168px] items-center justify-center">
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, var(--glow) 0%, transparent 66%), radial-gradient(circle at 50% 70%, var(--glow-soft) 0%, transparent 60%)',
            }}
          />
          <div className="absolute inset-[8px] rounded-full border border-[var(--line)]" />
          <div className="absolute inset-[16px] rounded-full border border-dashed border-[var(--line-faint)]" />
          <div
            className="absolute inset-[30px] rounded-full border border-[var(--line-strong)] opacity-70"
            style={{ boxShadow: 'inset 0 0 30px var(--glow-soft)' }}
          />
          <span
            className="relative z-10 select-none text-[84px] leading-none"
            style={{
              filter:
                'grayscale(1) sepia(0.95) saturate(2) brightness(1.16) drop-shadow(0 10px 26px rgba(214,190,152,0.32))',
            }}
            role="img"
            aria-label="Главный эмодзи года"
          >
            {top.emoji}
          </span>
        </div>

        <p className="mt-2 text-[11px] text-ink-soft">
          {top.emoji} — твоё главное эмодзи в 2026 году
        </p>
        <div className="pill mt-2 border-[var(--line-strong)] text-gold">
          использовано {formatNumber(stats.emojis.totalUsed)} раз
        </div>
      </Reveal>

      <Reveal delay={0.22} className="mt-6 w-full text-left">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[8.5px] uppercase tracking-[0.2em] text-ink-faint">Топ-5 года</span>
          <span className="text-[8.5px] uppercase tracking-[0.16em] text-ink-faint">раз</span>
        </div>
        <div className="divide-y divide-[var(--line-faint)]">
          {stats.emojis.top.map((emoji, i) => (
            <div key={`${emoji.emoji}-${i}`} className="flex items-center gap-3 py-2.5">
              <span className="w-4 text-[9px] tabular text-ink-faint">{i + 1}</span>
              <span
                className="text-[20px] leading-none"
                style={{ filter: 'grayscale(.85) sepia(.7) saturate(1.6) brightness(1.12)' }}
              >
                {emoji.emoji}
              </span>
              <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-[var(--line-faint)]">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${Math.max(6, (emoji.count / max) * 100)}%`,
                    background: 'linear-gradient(90deg, var(--bronze), var(--gold))',
                  }}
                />
              </div>
              <span className="w-12 text-right text-[11px] tabular text-ink-soft">
                {formatNumber(emoji.count)}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-[9.5px] text-ink-faint">
          <DisplayNumber value={stats.emojis.totalUsed} skipSignal={skipSignal} /> эмодзи за год
        </p>
      </Reveal>
    </ScreenFrame>
  )
}
