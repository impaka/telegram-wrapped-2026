import type { GenerationConfig, SessionResponse } from '../types'

const BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') ?? ''

const TIMEOUT_MS = 12_000

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const response = await fetch(`${BASE}${path}`, {
      ...init,
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        ...(init.body ? { 'Content-Type': 'application/json' } : {}),
        ...(init.headers ?? {}),
      },
    })
    if (!response.ok) {
      const detail = await response.text().catch(() => '')
      throw new Error(`API ${response.status}: ${detail.slice(0, 200)}`)
    }
    return (await response.json()) as T
  } finally {
    window.clearTimeout(timer)
  }
}

export async function createSession(
  initDataValue: string,
  salt: string,
  startParam?: string,
): Promise<SessionResponse> {
  if (!initDataValue) throw new Error('no init data')
  return request<SessionResponse>('/api/session', {
    method: 'POST',
    body: JSON.stringify({ initData: initDataValue, salt, startParam: startParam ?? '' }),
  })
}

export async function fetchConfig(): Promise<GenerationConfig> {
  return request<GenerationConfig>('/api/config')
}

export async function trackEvent(
  initDataValue: string,
  event: string,
  meta?: Record<string, unknown>,
): Promise<void> {
  if (!initDataValue) return
  try {
    const payload = JSON.stringify({ initData: initDataValue, event, meta: meta ?? {} })
    const ok = await fetch(`${BASE}/api/event`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
      keepalive: true,
    })
    if (!ok.ok) throw new Error('event rejected')
  } catch {
    /* analytics must never break the experience */
  }
}

export async function sendShareCard(
  initDataValue: string,
  dataUrl: string,
): Promise<{ ok: boolean; message?: string }> {
  if (!initDataValue) return { ok: false, message: 'Откройте приложение в Telegram' }
  try {
    return await request<{ ok: boolean; message?: string }>('/api/share', {
      method: 'POST',
      body: JSON.stringify({ initData: initDataValue, image: dataUrl }),
    })
  } catch (error) {
    return {
      ok: false,
      message: error instanceof Error ? error.message : 'Не удалось отправить карточку',
    }
  }
}
