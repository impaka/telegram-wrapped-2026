import type {
  ComparisonItem,
  GenerationConfig,
  Highlight,
  MonthlyPoint,
  Period,
  TelegramUser,
  WrappedStats,
} from '../types'
import { DEFAULT_CONFIG } from '../config/defaults'
import { resolveCharacter } from './personality'
import { logNormalPercentile } from './percentile'
import { clamp, createRandom, distribute, randFloat, randInt, type Random, sum } from './random'
import { formatNumber, monthGenitive, monthName, monthShort } from './format'

const WEEKDAYS = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье']
const WEEKDAYS_SHORT = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']

const EMOJI_POOL = [
  ['😂', 1.0],
  ['❤️', 0.95],
  ['🔥', 0.9],
  ['🥰', 0.7],
  ['👏', 0.62],
  ['😊', 0.6],
  ['🤝', 0.5],
  ['🙏', 0.52],
  ['✨', 0.48],
  ['💯', 0.4],
  ['😎', 0.42],
  ['🤍', 0.44],
  ['🫶', 0.38],
  ['😅', 0.5],
  ['🤔', 0.36],
  ['🎉', 0.34],
  ['👀', 0.4],
  ['🌙', 0.3],
  ['🥂', 0.26],
  ['🪄', 0.22],
] as const

function bounds(config: GenerationConfig, key: string): [number, number] {
  const r = config.ranges[key] ?? DEFAULT_CONFIG.ranges[key]
  if (!r) return [1, 100]
  return [Math.max(1, Math.round(r.min)), Math.max(1, Math.round(r.max))]
}

function intIn(config: GenerationConfig, key: string, rnd: Random): number {
  const [min, max] = bounds(config, key)
  return randInt(rnd, min, Math.max(min, max))
}

function cappedIn(
  config: GenerationConfig,
  key: string,
  cap: number,
  rnd: Random,
): number {
  const [min, max] = bounds(config, key)
  const upper = Math.max(min, Math.min(max, Math.round(cap)))
  return randInt(rnd, min, upper)
}

function weightedIndex(rnd: Random, weights: number[]): number {
  const total = sum(weights)
  let cursor = rnd() * total
  for (let i = 0; i < weights.length; i++) {
    cursor -= weights[i]
    if (cursor <= 0) return i
  }
  return weights.length - 1
}

function periodForHour(hour: number): Period {
  if (hour >= 5 && hour < 12) return 'morning'
  if (hour >= 12 && hour < 18) return 'day'
  if (hour >= 18 && hour < 23) return 'evening'
  return 'night'
}

function pickPeakHour(rnd: Random): number {
  // Most people peak in the evening, but a stable minority lives at night.
  const base = Array.from({ length: 24 }, (_, hour) => {
    if (hour >= 18 && hour <= 23) return 3.2
    if (hour >= 12 && hour < 18) return 2.2
    if (hour >= 8 && hour < 12) return 1.5
    if (hour >= 0 && hour < 6) return 0.65
    return 0.4
  })
  return weightedIndex(rnd, base)
}

function buildHourly(rnd: Random): number[] {
  const personal = pickPeakHour(rnd)
  const weights = Array.from({ length: 24 }, (_, hour) => {
    const dist = Math.min(Math.abs(hour - personal), 24 - Math.abs(hour - personal))
    const bell = Math.exp(-(dist * dist) / (2 * 3.1 * 3.1))
    return 0.16 + bell * (1.6 + rnd() * 0.8) + rnd() * 0.22
  })
  const total = 10_000
  const values = distribute(total, weights)
  return values
}

function buildComparisons(stats: {
  sent: number
  hours: number
  stickers: number
  visits: number
}): ComparisonItem[] {
  const note = 'Игровая условная категория'
  return [
    {
      key: 'messages',
      label: 'Сообщений отправлено',
      percentile: logNormalPercentile(stats.sent, 6800, 0.82),
      value: formatNumber(stats.sent),
      note,
    },
    {
      key: 'time',
      label: 'Часов в Telegram',
      percentile: logNormalPercentile(stats.hours, 340, 0.72),
      value: `${formatNumber(stats.hours)} ч`,
      note,
    },
    {
      key: 'stickers',
      label: 'Стикеров отправлено',
      percentile: logNormalPercentile(stats.stickers, 620, 1.05),
      value: formatNumber(stats.stickers),
      note,
    },
    {
      key: 'visits',
      label: 'Заходов в приложение',
      percentile: logNormalPercentile(stats.visits, 1250, 0.55),
      value: formatNumber(stats.visits),
      note,
    },
  ]
}

function buildHighlights(comparisons: ComparisonItem[], stickers: number): Highlight[] {
  const byMetric: Record<string, Highlight> = {
    messages: { label: 'Сообщений', value: comparisons[0].value },
    time: { label: 'Часов в Telegram', value: comparisons[1].value },
    stickers: { label: 'Стикеров', value: formatNumber(stickers) },
    visits: { label: 'Заходов', value: comparisons[3].value },
  }
  return comparisons
    .slice()
    .sort((a, b) => b.percentile - a.percentile)
    .slice(0, 3)
    .map((c) => byMetric[c.key])
}

export interface GenerateOptions {
  isDemo?: boolean
  seed?: string
}

export function generateStats(
  user: TelegramUser,
  config: GenerationConfig,
  options: GenerateOptions = {},
): WrappedStats {
  const seed = options.seed ?? config.seed ?? `local:${user.id}`
  const rnd = createRandom(`${seed}:${config.version}:${config.epoch}`)

  // --- Messages -----------------------------------------------------------
  const sent = intIn(config, 'messages_sent', rnd)
  const [recvMin, recvMax] = bounds(config, 'messages_received')
  const received = clamp(Math.round(sent * randFloat(rnd, 0.82, 1.62)), recvMin, recvMax)
  const averagePerDay = Math.max(1, Math.round(sent / 365))

  const monthWeights = Array.from({ length: 12 }, () => randFloat(rnd, 0.55, 1.35))
  const peakMonthIndex = weightedIndex(rnd, monthWeights)
  monthWeights[peakMonthIndex] *= 1.5 + rnd() * 1.15
  const monthlyValues = distribute(sent, monthWeights)
  const monthly: MonthlyPoint[] = monthlyValues.map((value, i) => ({
    month: monthShort(i),
    value,
  }))

  // --- Visits -------------------------------------------------------------
  const visitsTotal = intIn(config, 'visits', rnd)
  const [silentMin, silentMax] = bounds(config, 'silent_visits')
  const silent = clamp(
    Math.round(visitsTotal * randFloat(rnd, 0.18, 0.62)),
    Math.min(silentMin, visitsTotal),
    Math.min(silentMax, visitsTotal),
  )
  const silentPercent = Math.round((silent / Math.max(1, visitsTotal)) * 100)

  // --- Time ---------------------------------------------------------------
  const hours = intIn(config, 'hours', rnd)
  const days = Math.round((hours / 24) * 10) / 10
  const minutesPerDay = Math.round((hours * 60) / 365)
  const ringPercent = clamp(Math.round((minutesPerDay / 180) * 100), 6, 96)

  // --- Weekly rhythm ------------------------------------------------------
  const weekdayWeights = Array.from({ length: 7 }, () => randFloat(rnd, 0.55, 1.25))
  const peakWeekdayIndex = weightedIndex(rnd, weekdayWeights)
  weekdayWeights[peakWeekdayIndex] *= 1.3 + rnd() * 0.9
  const weekdayValues = distribute(sent, weekdayWeights)
  const weekdays: MonthlyPoint[] = weekdayValues.map((value, i) => ({
    month: WEEKDAYS_SHORT[i],
    value,
  }))

  // --- Hourly rhythm ------------------------------------------------------
  const hourly = buildHourly(rnd)
  let peakHour = 0
  hourly.forEach((value, hour) => {
    if (value > hourly[peakHour]) peakHour = hour
  })
  const peakPeriod = periodForHour(peakHour)

  // --- Media --------------------------------------------------------------
  const photos = cappedIn(config, 'photos', sent * 0.45, rnd)
  const videos = cappedIn(config, 'videos', sent * 0.12, rnd)
  const gifs = cappedIn(config, 'gifs', sent * 0.22, rnd)
  const stickers = cappedIn(config, 'stickers', sent * 0.9, rnd)
  const voice = cappedIn(config, 'voice', sent * 0.32, rnd)
  const mediaTotal = photos + videos + gifs + stickers + voice

  // --- Emoji --------------------------------------------------------------
  const emojiPool = EMOJI_POOL.slice()
  const chosen: Array<readonly [string, number]> = []
  for (let i = 0; i < 5 && emojiPool.length > 0; i++) {
    const weights = emojiPool.map(([, w]) => w)
    const index = weightedIndex(rnd, weights)
    chosen.push(emojiPool[index])
    emojiPool.splice(index, 1)
  }
  const emojiTotal = Math.max(20, Math.round(sent * randFloat(rnd, 0.28, 0.72)))
  const shares = [0.36, 0.24, 0.17, 0.13, 0.1]
  const topEmojis = chosen.map(([emoji], i) => ({
    emoji,
    count: Math.max(1, Math.round(emojiTotal * shares[i])),
  }))
  const emojiUsed = sum(topEmojis.map((e) => e.count))

  // --- Social -------------------------------------------------------------
  const newDialogs = intIn(config, 'new_dialogs', rnd)
  const [peopleMin, peopleMax] = bounds(config, 'people')
  const people = Math.max(newDialogs, randInt(rnd, peopleMin, Math.max(peopleMin, peopleMax)))
  const groups = intIn(config, 'groups', rnd)
  const channels = intIn(config, 'channels', rnd)

  // --- Records ------------------------------------------------------------
  const longestStreakDays = Math.min(365, intIn(config, 'longest_streak', rnd))
  const longestSilenceDays = Math.min(365, intIn(config, 'longest_silence', rnd))
  const deletedMessages = cappedIn(config, 'deleted', sent * 0.06, rnd)

  const busiestMonthWeights = monthlyValues.map((v) => v + 1)
  const busiestMonth = weightedIndex(rnd, busiestMonthWeights)
  const busiestDayNumber = randInt(rnd, 1, 28)
  const busiestCount = clamp(
    Math.round((sent / 365) * randFloat(rnd, 2.4, 5.2)),
    3,
    sent,
  )

  const comparisons = buildComparisons({
    sent,
    hours,
    stickers,
    visits: visitsTotal,
  })

  const core = {
    version: config.version,
    epoch: config.epoch,
    generatedAt: new Date().toISOString(),
    telegramId: user.id,
    messages: {
      sent,
      received,
      averagePerDay,
      monthly,
      peakMonth: monthName(peakMonthIndex),
    },
    visits: {
      total: visitsTotal,
      silent,
      silentPercent,
    },
    time: {
      hours,
      days,
      minutesPerDay,
      ringPercent,
    },
    activity: {
      peakMonth: monthGenitive(peakMonthIndex),
      peakMonthIndex,
      peakWeekday: WEEKDAYS[peakWeekdayIndex],
      peakWeekdayIndex,
      weekdays,
      peakHour,
      peakPeriod,
      hourly,
    },
    media: {
      photos,
      videos,
      gifs,
      stickers,
      voice,
      total: mediaTotal,
    },
    emojis: {
      top: topEmojis,
      totalUsed: emojiUsed,
    },
    social: {
      newDialogs,
      groups,
      channels,
      people,
    },
    records: {
      longestSilenceDays,
      busiestDay: {
        date: `${config.year}-${String(busiestMonth + 1).padStart(2, '0')}-${String(busiestDayNumber).padStart(2, '0')}`,
        count: busiestCount,
      },
      longestStreakDays,
      deletedMessages,
    },
    comparisons,
    highlights: buildHighlights(comparisons, stickers),
    isDemo: options.isDemo ?? false,
  }

  const character = resolveCharacter(core, config)

  return {
    ...core,
    character,
  }
}

export const PERIOD_LABEL: Record<Period, string> = {
  morning: 'Утро',
  day: 'День',
  evening: 'Вечер',
  night: 'Ночь',
}

export const PERIOD_SENTENCE: Record<Period, string> = {
  morning: 'Твой день начинается с Telegram',
  day: 'Ты на связи в разгар дня',
  evening: 'Твой пик — тёплый вечер',
  night: 'После полуночи ты особенно разговорчив',
}
