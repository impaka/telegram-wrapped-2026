/* Minimal, dependency-free typings for the Telegram WebApp SDK. */

export interface TelegramWebAppUser {
  id: number
  is_bot?: boolean
  first_name: string
  last_name?: string
  username?: string
  language_code?: string
  is_premium?: boolean
  photo_url?: string
}

export interface TelegramThemeParams {
  bg_color?: string
  text_color?: string
  hint_color?: string
  link_color?: string
  button_color?: string
  button_text_color?: string
  secondary_bg_color?: string
  header_bg_color?: string
  accent_text_color?: string
  section_bg_color?: string
  section_header_text_color?: string
  subtitle_text_color?: string
  destructive_text_color?: string
}

export interface TelegramWebApp {
  initData: string
  initDataUnsafe: {
    query_id?: string
    user?: TelegramWebAppUser
    receiver?: TelegramWebAppUser
    start_param?: string
    auth_date?: number
    hash?: string
  }
  version: string
  platform: string
  colorScheme: 'light' | 'dark'
  themeParams: TelegramThemeParams
  isExpanded: boolean
  isFullscreen?: boolean
  viewportHeight: number
  viewportStableHeight: number
  headerColor: string
  backgroundColor: string
  isClosingConfirmationEnabled: boolean
  ready: () => void
  expand: () => void
  close: () => void
  requestFullscreen?: () => void
  exitFullscreen?: () => void
  disableVerticalSwipes?: () => void
  enableClosingConfirmation?: () => void
  disableClosingConfirmation?: () => void
  setHeaderColor: (color: string) => void
  setBackgroundColor: (color: string) => void
  onEvent: (event: string, handler: () => void) => void
  offEvent: (event: string, handler: () => void) => void
  openTelegramLink: (url: string) => void
  openLink: (url: string, options?: { try_instant_view?: boolean }) => void
  shareMessage?: (messageId: string, callback?: (sent: boolean) => void) => void
  switchInlineQuery?: (query: string, chooseChatTypes?: string[]) => void
  isVersionAtLeast?: (version: string) => boolean
  HapticFeedback?: {
    impactOccurred: (style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft') => void
    notificationOccurred: (type: 'error' | 'success' | 'warning') => void
    selectionChanged: () => void
  }
  CloudStorage?: {
    setItem: (key: string, value: string, cb?: (error: string | null, ok?: boolean) => void) => void
    getItem: (key: string, cb: (error: string | null, value?: string) => void) => void
    removeItem: (key: string, cb?: (error: string | null, ok?: boolean) => void) => void
  }
}

declare global {
  interface Window {
    Telegram?: {
      WebApp?: TelegramWebApp
    }
  }
}

export function getWebApp(): TelegramWebApp | null {
  try {
    return window.Telegram?.WebApp ?? null
  } catch {
    return null
  }
}

export function haptic(type: 'light' | 'medium' | 'success' | 'selection' | 'warning' = 'light'): void {
  const app = getWebApp()
  if (!app?.HapticFeedback) return
  try {
    if (type === 'success' || type === 'warning') {
      app.HapticFeedback.notificationOccurred(type)
    } else if (type === 'selection') {
      app.HapticFeedback.selectionChanged()
    } else {
      app.HapticFeedback.impactOccurred(type)
    }
  } catch {
    /* noop */
  }
}

export function telegramUser() {
  const user = getWebApp()?.initDataUnsafe?.user
  if (!user) return null
  return {
    id: user.id,
    firstName: user.first_name || 'Гость',
    lastName: user.last_name,
    username: user.username,
    languageCode: user.language_code,
    isPremium: user.is_premium,
    photoUrl: user.photo_url,
  }
}

export function initData(): string {
  return getWebApp()?.initData ?? ''
}

export function isInsideTelegram(): boolean {
  return Boolean(getWebApp()?.initData)
}

export function openTelegramLink(url: string): void {
  const app = getWebApp()
  if (app && typeof app.openTelegramLink === 'function') {
    app.openTelegramLink(url)
    return
  }
  window.open(url, '_blank', 'noopener,noreferrer')
}

export function closeApp(): void {
  const app = getWebApp()
  if (app && typeof app.close === 'function') {
    app.close()
    return
  }
  window.history.length > 1 ? window.history.back() : window.close()
}
