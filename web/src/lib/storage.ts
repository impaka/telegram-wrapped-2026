import type { PersistedSession, WrappedStats } from '../types'

const PREFIX = 'twrapped:2026'

export function getSalt(): string {
  const key = `${PREFIX}:salt`
  try {
    const existing = localStorage.getItem(key)
    if (existing) return existing
    const bytes = new Uint8Array(16)
    crypto.getRandomValues(bytes)
    const salt = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
    localStorage.setItem(key, salt)
    return salt
  } catch {
    return 'static-salt'
  }
}

export function regenerateSalt(): string {
  const bytes = new Uint8Array(16)
  crypto.getRandomValues(bytes)
  const salt = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
  try {
    localStorage.setItem(`${PREFIX}:salt`, salt)
  } catch {
    /* noop */
  }
  return salt
}

export function loadStats(telegramId: number, configVersion: number, epoch: number): WrappedStats | null {
  try {
    const raw = localStorage.getItem(`${PREFIX}:stats:${telegramId}`)
    if (!raw) return null
    const data = JSON.parse(raw) as PersistedSession
    if (!data?.stats) return null
    if (data.configVersion !== configVersion || data.epoch !== epoch) return null
    return data.stats
  } catch {
    return null
  }
}

export function saveStats(stats: WrappedStats, salt: string): void {
  try {
    const payload: PersistedSession = {
      stats,
      configVersion: stats.version,
      epoch: stats.epoch,
      salt,
    }
    localStorage.setItem(`${PREFIX}:stats:${stats.telegramId}`, JSON.stringify(payload))
  } catch {
    /* storage can be unavailable in private mode */
  }
}

export function updateStoredStats(stats: WrappedStats): void {
  try {
    const key = `${PREFIX}:stats:${stats.telegramId}`
    const raw = localStorage.getItem(key)
    if (!raw) return
    const data = JSON.parse(raw) as PersistedSession
    data.stats = stats
    localStorage.setItem(key, JSON.stringify(data))
  } catch {
    /* noop */
  }
}

export function clearStats(telegramId: number): void {
  try {
    localStorage.removeItem(`${PREFIX}:stats:${telegramId}`)
  } catch {
    /* noop */
  }
}

export function loadProgress(telegramId: number): { screen: number; completed: boolean } {
  try {
    const raw = localStorage.getItem(`${PREFIX}:progress:${telegramId}`)
    if (!raw) return { screen: 0, completed: false }
    const data = JSON.parse(raw) as { screen?: number; completed?: boolean }
    return {
      screen: Number.isInteger(data.screen) ? Math.max(0, Number(data.screen)) : 0,
      completed: Boolean(data.completed),
    }
  } catch {
    return { screen: 0, completed: false }
  }
}

export function saveProgress(telegramId: number, screen: number, completed: boolean): void {
  try {
    localStorage.setItem(
      `${PREFIX}:progress:${telegramId}`,
      JSON.stringify({ screen, completed, updatedAt: Date.now() }),
    )
  } catch {
    /* noop */
  }
}

export function resetAll(telegramId: number): void {
  try {
    localStorage.removeItem(`${PREFIX}:stats:${telegramId}`)
    localStorage.removeItem(`${PREFIX}:progress:${telegramId}`)
  } catch {
    /* noop */
  }
}
