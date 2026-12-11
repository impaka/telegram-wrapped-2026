import { cn } from './utils'

interface AppHeaderProps {
  theme: 'dark' | 'light'
  onToggleTheme: () => void
  onClose: () => void
  isDemo?: boolean
}

export function AppHeader({ theme, onToggleTheme, onClose, isDemo }: AppHeaderProps) {
  return (
    <header className="relative z-30 flex h-[54px] shrink-0 items-center justify-between px-5 safe-top">
      <div className="flex items-center gap-2.5">
        <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--line)] text-gold">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M22 2.6 2.4 10.4l7.9 2.7L22 2.6Z" fill="currentColor" opacity="0.95" />
            <path d="M22 2.6 10.3 13.1l.9 7.2 3.5-4.4 4.8 2.4L22 2.6Z" fill="currentColor" opacity="0.6" />
          </svg>
        </span>
        <div className="flex flex-col leading-none">
          <span className="text-[11px] font-medium tracking-[0.16em] text-ink-soft">
            Telegram Wrapped
          </span>
          <span className="mt-1 text-[8.5px] tracking-[0.34em] text-ink-faint">
            {isDemo ? 'ДЕМО-РЕЖИМ' : 'ЛИЧНОЕ ИЗДАНИЕ · 2026'}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
          className="icon-button !h-8 !w-8 border-transparent bg-transparent"
        >
          {theme === 'dark' ? (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
              <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.3" />
              <path d="M12 2.6v2M12 19.4v2M2.6 12h2M19.4 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M20 14.2A8.4 8.4 0 1 1 9.8 4a6.6 6.6 0 0 0 10.2 10.2Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
            </svg>
          )}
        </button>
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть"
          className={cn('icon-button !h-8 !w-8 border-transparent bg-transparent text-ink-soft')}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  )
}
