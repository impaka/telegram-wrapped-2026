export type Period = 'morning' | 'day' | 'evening' | 'night'

export interface MetricRange {
  min: number
  max: number
  enabled: boolean
  label?: string
}

export interface ScreenToggle {
  id: string
  enabled: boolean
}

export interface CharacterTitle {
  id: string
  title: string
  description: string
  affinity: Record<string, number>
  enabled?: boolean
}

export interface GenerationConfig {
  version: number
  epoch: number
  year: number
  botUsername: string
  greeting: string
  ranges: Record<string, MetricRange>
  screens: ScreenToggle[]
  titles: CharacterTitle[]
  seed?: string
}

export interface TelegramUser {
  id: number
  firstName: string
  lastName?: string
  username?: string
  languageCode?: string
  isPremium?: boolean
  photoUrl?: string
}

export interface MonthlyPoint {
  month: string
  value: number
}

export interface EmojiUse {
  emoji: string
  count: number
}

export interface Trait {
  label: string
  value: number
}

export interface ComparisonItem {
  key: string
  label: string
  percentile: number
  value: string
  note: string
}

export interface Highlight {
  label: string
  value: string
  suffix?: string
}

export interface WrappedStats {
  version: number
  epoch: number
  generatedAt: string
  telegramId: number
  messages: {
    sent: number
    received: number
    averagePerDay: number
    monthly: MonthlyPoint[]
    peakMonth: string
  }
  visits: {
    total: number
    silent: number
    silentPercent: number
  }
  time: {
    hours: number
    days: number
    minutesPerDay: number
    ringPercent: number
  }
  activity: {
    peakMonth: string
    peakMonthIndex: number
    peakWeekday: string
    peakWeekdayIndex: number
    weekdays: MonthlyPoint[]
    peakHour: number
    peakPeriod: Period
    hourly: number[]
  }
  media: {
    photos: number
    videos: number
    gifs: number
    stickers: number
    voice: number
    total: number
  }
  emojis: {
    top: EmojiUse[]
    totalUsed: number
  }
  social: {
    newDialogs: number
    groups: number
    channels: number
    people: number
  }
  records: {
    longestSilenceDays: number
    busiestDay: { date: string; count: number }
    longestStreakDays: number
    deletedMessages: number
  }
  character: {
    id: string
    title: string
    description: string
    traits: Trait[]
  }
  comparisons: ComparisonItem[]
  highlights: Highlight[]
  isDemo: boolean
}

export interface SessionResponse {
  user: TelegramUser
  seed: string
  config: GenerationConfig
  isAdmin: boolean
  isDemo: boolean
}

export interface PersistedSession {
  stats: WrappedStats
  configVersion: number
  epoch: number
  salt: string
}
