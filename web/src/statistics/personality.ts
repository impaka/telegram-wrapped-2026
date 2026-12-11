import type { GenerationConfig, Trait, WrappedStats } from '../types'
import { clamp, createRandom } from './random'

type CharacterSource = Omit<WrappedStats, 'character'>

type FeatureKey =
  | 'sent'
  | 'received'
  | 'visits'
  | 'hours'
  | 'stickers'
  | 'voice'
  | 'media'
  | 'photos'
  | 'emoji'
  | 'silence'
  | 'night'
  | 'streak'
  | 'groups'
  | 'channels'
  | 'dialogs'
  | 'people'
  | 'deleted'

function features(stats: CharacterSource, config: GenerationConfig): Record<FeatureKey, number> {
  const range = config.ranges
  const normalize = (key: string, value: number): number => {
    const r = range[key]
    if (!r || r.max <= r.min) return 0.5
    return clamp((value - r.min) / (r.max - r.min), 0, 1)
  }
  const hourlyTotal = stats.activity.hourly.reduce((a, b) => a + b, 0) || 1
  const nightShare =
    stats.activity.hourly.slice(0, 6).reduce((a, b) => a + b, 0) / hourlyTotal
  const mediaTotal = stats.media.total

  return {
    sent: normalize('messages_sent', stats.messages.sent),
    received: normalize('messages_received', stats.messages.received),
    visits: normalize('visits', stats.visits.total),
    hours: normalize('hours', stats.time.hours),
    stickers: normalize('stickers', stats.media.stickers),
    voice: normalize('voice', stats.media.voice),
    media: clamp(mediaTotal / Math.max(1, stats.messages.sent * 0.45), 0, 1),
    photos: normalize('photos', stats.media.photos),
    emoji: clamp(stats.emojis.totalUsed / Math.max(1, stats.messages.sent * 0.55), 0, 1),
    silence: clamp(stats.visits.silentPercent / 100, 0, 1),
    night: clamp(nightShare * 2.1, 0, 1),
    streak: normalize('longest_streak', stats.records.longestStreakDays),
    groups: normalize('groups', stats.social.groups),
    channels: normalize('channels', stats.social.channels),
    dialogs: normalize('new_dialogs', stats.social.newDialogs),
    people: normalize('people', stats.social.people),
    deleted: normalize('deleted', stats.records.deletedMessages),
  }
}

function buildTraits(stats: CharacterSource, config: GenerationConfig): Trait[] {
  const f = features(stats, config)
  return [
    { label: 'Общительность', value: Math.round((f.sent * 0.55 + f.received * 0.25 + f.people * 0.2) * 100) },
    { label: 'Ночная активность', value: Math.round(f.night * 100) },
    { label: 'Медиа', value: Math.round(f.media * 100) },
    { label: 'Стикеры', value: Math.round(f.stickers * 100) },
    { label: 'Молчаливость', value: Math.round(f.silence * 100) },
  ]
}

export function resolveCharacter(
  stats: CharacterSource,
  generationConfig: Pick<GenerationConfig, 'ranges' | 'titles'>,
): WrappedStats['character'] {
  const config = generationConfig as GenerationConfig
  const f = features(stats, config)
  const titles = generationConfig.titles
  const enabled = titles.filter((t) => t.enabled !== false)
  const pool = enabled.length > 0 ? enabled : titles
  const rnd = createRandom(`character:${stats.telegramId}:${stats.version}:${stats.epoch}`)

  let best = pool[0]
  let bestScore = -Infinity
  for (const title of pool) {
    let score = rnd() * 0.12
    for (const [key, weight] of Object.entries(title.affinity ?? {})) {
      score += (f[key as FeatureKey] ?? 0) * weight
    }
    if (score > bestScore) {
      bestScore = score
      best = title
    }
  }

  return {
    id: best?.id ?? 'quiet_reader',
    title: best?.title ?? 'Тихий читатель',
    description:
      best?.description ??
      'Ты знаешь всё, но предпочитаешь наблюдать. Твоё молчание — не отсутствие, а внимание.',
    traits: buildTraits(stats, config),
  }
}
