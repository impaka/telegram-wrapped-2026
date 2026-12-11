import { useCallback, useEffect, useState } from 'react'
import { getWebApp } from '../lib/telegram'

export type ThemeMode = 'dark' | 'light'

const THEME_KEY = 'twrapped:2026:theme'

function initialTheme(): ThemeMode {
  try {
    const stored = localStorage.getItem(THEME_KEY)
    if (stored === 'dark' || stored === 'light') return stored
  } catch {
    /* noop */
  }
  const app = getWebApp()
  if (app?.colorScheme === 'light') return 'light'
  if (!app) return 'dark'
  return 'dark'
}

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(initialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    const meta = document.querySelector('meta[name="theme-color"]')
    meta?.setAttribute('content', theme === 'dark' ? '#0b0b0a' : '#f3ede3')
    try {
      localStorage.setItem(THEME_KEY, theme)
    } catch {
      /* noop */
    }
    const app = getWebApp()
    try {
      app?.setHeaderColor(theme === 'dark' ? '#0b0b0a' : '#f3ede3')
      app?.setBackgroundColor(theme === 'dark' ? '#0b0b0a' : '#f3ede3')
    } catch {
      /* older clients */
    }
  }, [theme])

  useEffect(() => {
    const app = getWebApp()
    const onThemeChange = () => {
      try {
        const stored = localStorage.getItem(THEME_KEY)
        if (stored === 'dark' || stored === 'light') return
      } catch {
        /* noop */
      }
      setTheme(app?.colorScheme === 'light' ? 'light' : 'dark')
    }
    app?.onEvent('themeChanged', onThemeChange)
    return () => app?.offEvent('themeChanged', onThemeChange)
  }, [])

  const toggle = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }, [])

  return { theme, toggle, setTheme }
}
