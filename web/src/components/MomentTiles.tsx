import { formatNumber } from '../statistics/format'

const TILES = [
  {
    background:
      'radial-gradient(120% 140% at 18% 5%, color-mix(in srgb, var(--gold) 52%, transparent) 0%, transparent 55%), linear-gradient(145deg, #2a251c 0%, #12110f 68%)',
    shape: 'circle',
  },
  {
    background:
      'linear-gradient(165deg, color-mix(in srgb, var(--bronze) 55%, #17150f) 0%, #0f0f0d 72%)',
    shape: 'arch',
  },
  {
    background:
      'radial-gradient(90% 110% at 80% 100%, color-mix(in srgb, var(--gold) 38%, transparent) 0%, transparent 62%), linear-gradient(145deg, #211d16 0%, #0c0c0b 75%)',
    shape: 'line',
  },
]

export function MomentTiles({ photos }: { photos: number }) {
  return (
    <div className="grid grid-cols-[1.25fr_1fr_0.8fr] gap-2">
      {TILES.map((tile, index) => (
        <div
          key={index}
          className="relative h-[86px] overflow-hidden rounded-[14px] border border-[var(--line-faint)]"
          style={{ background: tile.background }}
        >
          <span
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'radial-gradient(circle at 70% 20%, rgba(255,255,255,.22), transparent 42%)',
              mixBlendMode: 'soft-light',
            }}
          />
          {tile.shape === 'circle' ? (
            <span className="absolute bottom-[-22px] right-[-10px] h-[74px] w-[74px] rounded-full border border-[var(--line-strong)] bg-[var(--glow)] blur-[1px]" />
          ) : null}
          {tile.shape === 'arch' ? (
            <span className="absolute left-1/2 top-1/2 h-[54px] w-[38px] -translate-x-1/2 -translate-y-1/2 rounded-t-full border border-[var(--line-strong)] bg-[var(--glow-soft)]" />
          ) : null}
          {tile.shape === 'line' ? (
            <span className="absolute inset-x-3 top-1/2 h-px bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent opacity-60" />
          ) : null}
          {index === 2 ? (
            <span className="absolute bottom-2 right-2 text-[9px] tabular text-ink-soft">
              +{formatNumber(Math.max(0, photos - 3))}
            </span>
          ) : null}
        </div>
      ))}
    </div>
  )
}
