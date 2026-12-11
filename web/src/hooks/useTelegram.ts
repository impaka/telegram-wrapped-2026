import { useEffect } from 'react'
import { getWebApp, initData, telegramUser, type TelegramWebAppUser } from '../lib/telegram'
import { useTheme } from './useTheme'

interface UseTelegramOptions {
  onClose?: () => void
}

export function useTelegram(options: UseTelegramOptions = {}) {
  const themeState = useTheme()

  useEffect(() => {
    const app = getWebApp()
    if (!app) return
    try {
      app.ready()
      app.expand()
      if (app.isVersionAtLeast?.('8.0') && typeof app.requestFullscreen === 'function') {
        app.requestFullscreen()
      }
      app.disableVerticalSwipes?.()
      app.setHeaderColor(document.documentElement.dataset.theme === 'light' ? '#f3ede3' : '#0b0b0a')
      app.setBackgroundColor(document.documentElement.dataset.theme === 'light' ? '#f3ede3' : '#0b0b0a')
    } catch {
      /* older Telegram clients */
    }
  }, [])

  useEffect(() => {
    const app = getWebApp()
    if (!app) return
    const handleClose = () => options.onClose?.()
    app.onEvent('viewportChanged', handleClose)
    return () => app.offEvent('viewportChanged', handleClose)
  }, [options.onClose])

  const rawUser = telegramUser() as TelegramWebAppUser | null

  return {
    ...themeState,
    app: getWebApp(),
    rawUser,
    initData: initData(),
    isTelegram: Boolean(initData()),
    isPremium: Boolean(rawUser?.is_premium),
  }
}
