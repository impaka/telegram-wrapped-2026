import { DisplayNumber } from '../components/DisplayNumber'
import { ScreenFrame, MetricRow } from '../components/ScreenFrame'
import { Reveal } from '../components/motion'
import { MomentTiles } from '../components/MomentTiles'
import { Camera, Image, Mic, Sticker, Video } from '../components/Icons'
import { formatNumber } from '../statistics/format'
import type { ScreenProps } from './types'

export function MediaScreen({ stats, skipSignal, index, total }: ScreenProps) {
  const moments = stats.media.photos + stats.media.videos + stats.media.gifs
  const max = Math.max(stats.media.photos, stats.media.videos, stats.media.gifs, stats.media.stickers, stats.media.voice)

  const rows = [
    { key: 'photos', label: 'Фотографии', value: stats.media.photos, icon: <Camera size={15} /> },
    { key: 'videos', label: 'Видео', value: stats.media.videos, icon: <Video size={15} /> },
    { key: 'gifs', label: 'GIF', value: stats.media.gifs, icon: <Image size={15} /> },
    { key: 'stickers', label: 'Стикеры', value: stats.media.stickers, icon: <Sticker size={15} /> },
    { key: 'voice', label: 'Голосовые', value: stats.media.voice, icon: <Mic size={15} /> },
  ]

  return (
    <ScreenFrame
      kicker="Кадры года"
      index={index}
      total={total}
      title="Медиа"
      intro="Моменты, которыми ты делился — и которые остались в чатах."
    >
      <Reveal className="mt-1 flex items-end justify-between gap-4">
        <div>
          <div className="display-number text-[clamp(56px,17vw,76px)]">
            <DisplayNumber value={moments} skipSignal={skipSignal} />
          </div>
          <div className="mt-2 text-[9px] uppercase tracking-[0.18em] text-ink-faint">
            фото, видео и GIF
          </div>
        </div>
        <div className="pb-1 text-right text-[10px] leading-relaxed text-ink-soft">
          Ты делился
          <br />
          моментами жизни
        </div>
      </Reveal>

      <Reveal delay={0.12} className="mt-5">
        <MomentTiles photos={stats.media.photos} />
      </Reveal>

      <Reveal delay={0.2} className="mt-4">
        <div className="divide-y divide-[var(--line-faint)]">
          {rows.map((row, i) => (
            <MetricRow
              key={row.key}
              label={row.label}
              value={formatNumber(row.value)}
              percent={(row.value / max) * 100}
              icon={row.icon}
              delay={i * 70}
              skipSignal={skipSignal}
            />
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.34} className="mt-auto pt-3 text-center text-[9.5px] tracking-wide text-ink-faint">
        Всего {formatNumber(stats.media.total)} единиц медиа за год
      </Reveal>
    </ScreenFrame>
  )
}
