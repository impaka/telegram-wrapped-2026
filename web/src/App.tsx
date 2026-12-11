import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { AppHeader } from './components/AppHeader'
import { FooterNav } from './components/FooterNav'
import { ProgressRail } from './components/ProgressRail'
import { ShareSheet } from './components/ShareSheet'
import { PlaneMark } from './components/Logo'
import { haptic, initData as getInitData, isInsideTelegram, openTelegramLink, telegramUser } from './lib/telegram'
import { useTelegram } from './hooks/useTelegram'
import { createSession, trackEvent } from './lib/api'
import { getSalt, loadProgress, loadStats, saveProgress, saveStats, updateStoredStats } from './lib/storage'
import { DEFAULT_CONFIG } from './config/defaults'
import { generateStats } from './statistics/generate'
import { resolveCharacter } from './statistics/personality'
import { SCREEN_ORDER, SCREEN_REGISTRY } from './screens'
import type { GenerationConfig, TelegramUser, WrappedStats } from './types'
import { cn } from './components/utils'

interface BootResult {
  user: TelegramUser
  config: GenerationConfig
  seed: string
  isDemo: boolean
  isAdmin: boolean
  stats: WrappedStats
  screens: string[]
  progress: number
  completed: boolean
  maxVisited: number
}

function normalizeConfig(input: GenerationConfig | null | undefined): GenerationConfig {
  const config = input ?? DEFAULT_CONFIG
  return {
    ...DEFAULT_CONFIG,
    ...config,
    ranges: { ...DEFAULT_CONFIG.ranges, ...(config.ranges ?? {}) },
    screens:
      Array.isArray(config.screens) && config.screens.length > 0
        ? config.screens
        : DEFAULT_CONFIG.screens,
    titles:
      Array.isArray(config.titles) && config.titles.length > 0 ? config.titles : DEFAULT_CONFIG.titles,
    botUsername: config.botUsername || DEFAULT_CONFIG.botUsername,
    version: config.version || DEFAULT_CONFIG.version,
    epoch: config.epoch || DEFAULT_CONFIG.epoch,
  }
}

function visibleScreens(config: GenerationConfig): string[] {
  const enabled = new Set(
    config.screens.filter((screen) => screen.enabled !== false).map((screen) => screen.id),
  )
  const filtered = SCREEN_ORDER.filter(
    (id) => id === 'cover' || id === 'final' || enabled.has(id),
  )
  return filtered.length >= 2 ? filtered : [...SCREEN_ORDER]
}

async function boot(salt: string): Promise<BootResult> {
  const tgUser = telegramUser()
  const telegramData = getInitData()
  const startParam = window.Telegram?.WebApp?.initDataUnsafe?.start_param

  let user: TelegramUser = tgUser ?? {
    id: 842026731,
    firstName: 'Александр',
    username: 'wrapped_demo',
  }
  let config = normalizeConfig(DEFAULT_CONFIG)
  let seed = `demo:${salt}:${user.id}`
  let isDemo = true
  let isAdmin = false

  if (telegramData) {
    try {
      const session = await createSession(telegramData, salt, startParam)
      if (session?.user?.id) {
        user = session.user
        config = normalizeConfig(session.config)
        seed = session.seed || `session:${salt}:${user.id}:${config.version}:${config.epoch}`
        isDemo = Boolean(session.isDemo)
        isAdmin = Boolean(session.isAdmin)
      }
    } catch {
      // Offline or API unavailable: the experience stays intact with local generation.
    }
  }

  const screens = visibleScreens(config)
  const stored = loadStats(user.id, config.version, config.epoch)
  let stats = stored ?? generateStats(user, { ...config, seed }, { isDemo, seed })
  const refreshedCharacter = resolveCharacter(stats, config)
  const characterChanged = refreshedCharacter.id !== stats.character.id
  if (characterChanged) {
    stats = { ...stats, character: refreshedCharacter }
    if (stored) updateStoredStats(stats)
  }
  if (!stored) saveStats(stats, salt)

  const progress = loadProgress(user.id)
  const savedIndex = Math.min(Math.max(progress.screen, 0), screens.length - 1)

  return {
    user,
    config,
    seed,
    isDemo,
    isAdmin,
    stats,
    screens,
    progress: savedIndex,
    completed: progress.completed,
    maxVisited: progress.completed ? screens.length - 1 : savedIndex,
  }
}

export default function App() {
  const reduced = useReducedMotion()
  const { theme, toggle, isTelegram } = useTelegram()
  const [phase, setPhase] = useState<'loading' | 'ready' | 'error'>('loading')
  const [data, setData] = useState<BootResult | null>(null)
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [maxVisited, setMaxVisited] = useState(0)
  const [resumeIndex, setResumeIndex] = useState(0)
  const [completed, setCompleted] = useState(false)
  const [skipSignal, setSkipSignal] = useState(0)
  const [canSkip, setCanSkip] = useState(false)
  const [shareOpen, setShareOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const [exitOpen, setExitOpen] = useState(false)
  const [bootNonce, setBootNonce] = useState(0)

  const scroller = useRef<HTMLDivElement>(null)
  const toastTimer = useRef<number | null>(null)
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const trackedView = useRef(false)
  const hydrated = useRef(false)

  const notify = useCallback((message: string) => {
    setToast(message)
    if (toastTimer.current) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 2800)
  }, [])

  useEffect(() => {
    let cancelled = false
    setPhase('loading')
    const salt = getSalt()
    const started = Date.now()
    boot(salt)
      .then((result) => {
        if (cancelled) return
        const wait = Math.max(0, 700 - (Date.now() - started))
        window.setTimeout(() => {
          if (cancelled) return
          setData(result)
          setIndex(0)
          setMaxVisited(result.maxVisited)
          setResumeIndex(result.completed ? 0 : result.progress)
          setCompleted(result.completed)
          setPhase('ready')
          const telegramData = getInitData()
          if (telegramData) {
            void trackEvent(telegramData, 'app_open', { demo: result.isDemo })
          }
        }, wait)
      })
      .catch(() => {
        if (!cancelled) setPhase('error')
      })
    return () => {
      cancelled = true
    }
  }, [bootNonce])

  const screens = data?.screens ?? []
  const screenId = screens[index] ?? 'cover'
  const Screen = SCREEN_REGISTRY[screenId] ?? SCREEN_REGISTRY.cover
  const total = screens.length
  const isFinal = screenId === 'final'
  const hasProgress = resumeIndex > 0 && !completed

  useEffect(() => {
    if (index === 0 || phase !== 'ready') return
    setCanSkip(true)
    const timer = window.setTimeout(() => setCanSkip(false), 1900)
    return () => window.clearTimeout(timer)
  }, [index, phase])

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0, behavior: 'auto' })
    setSkipSignal(0)
  }, [index])

  useEffect(() => {
    if (phase !== 'ready' || !data) return
    if (!hydrated.current) {
      hydrated.current = true
      return
    }
    saveProgress(data.user.id, index, index === screens.length - 1)
  }, [index, phase, data, screens.length])

  useEffect(() => {
    if (phase !== 'ready' || !data || screenId !== 'final' || trackedView.current) return
    trackedView.current = true
    setCompleted(true)
    const telegramData = getInitData()
    if (telegramData) void trackEvent(telegramData, 'wrapped_view', { screen: 'final' })
  }, [screenId, phase, data])

  const goTo = useCallback(
    (next: number) => {
      if (!data) return
      const clamped = Math.min(Math.max(next, 0), screens.length - 1)
      setDirection(clamped >= index ? 1 : -1)
      setIndex(clamped)
      setResumeIndex(clamped)
      setMaxVisited((current) => Math.max(current, clamped))
      haptic('light')
    },
    [data, index, screens.length],
  )

  const next = useCallback(() => goTo(index + 1), [goTo, index])
  const prev = useCallback(() => goTo(index - 1), [goTo, index])

  const handleSkip = useCallback(() => {
    setCanSkip(false)
    setSkipSignal((value) => value + 1)
    haptic('selection')
  }, [])

  const handleStart = useCallback(
    (mode: 'start' | 'continue') => {
      if (mode === 'continue' && resumeIndex > 0) {
        goTo(resumeIndex)
        return
      }
      goTo(1)
    },
    [goTo, resumeIndex],
  )

  const handleShare = useCallback(() => {
    setShareOpen(true)
    haptic('medium')
    const telegramData = getInitData()
    if (telegramData) void trackEvent(telegramData, 'share_open', { screen: screenId })
  }, [screenId])

  const handleInvite = useCallback(() => {
    if (!data) return
    const deepLink = `https://t.me/${data.config.botUsername}?startapp=ref_${data.user.id}`
    const shareUrl = `https://t.me/share/url?url=${encodeURIComponent(deepLink)}&text=${encodeURIComponent(
      'Я собрал свой Telegram Wrapped 2026. А ты?',
    )}`
    haptic('light')
    if (isInsideTelegram()) openTelegramLink(shareUrl)
    else window.open(shareUrl, '_blank', 'noopener,noreferrer')
    const telegramData = getInitData()
    if (telegramData) void trackEvent(telegramData, 'invite', {})
  }, [data])

  const handleReplay = useCallback(() => {
    setCompleted(false)
    setResumeIndex(0)
    goTo(0)
    haptic('light')
  }, [goTo])

  const handleClose = useCallback(() => {
    haptic('light')
    if (isTelegram) {
      window.Telegram?.WebApp?.close()
      return
    }
    setExitOpen(true)
  }, [isTelegram])

  const handleTouchStart = (event: React.TouchEvent) => {
    const touch = event.touches[0]
    touchStart.current = { x: touch.clientX, y: touch.clientY }
  }

  const handleTouchEnd = (event: React.TouchEvent) => {
    if (!touchStart.current) return
    const touch = event.changedTouches[0]
    const dx = touch.clientX - touchStart.current.x
    const dy = touch.clientY - touchStart.current.y
    touchStart.current = null
    if (Math.abs(dx) < 72 || Math.abs(dy) > 52) return
    if (dx < 0 && index < screens.length - 1) next()
    if (dx > 0 && index > 0) prev()
  }

  const screenProps = data
    ? {
        stats: data.stats,
        config: data.config,
        user: data.user,
        index,
        total,
        skipSignal,
        hasProgress,
        onStart: handleStart,
        onShare: handleShare,
        onReplay: handleReplay,
        onInvite: handleInvite,
      }
    : null

  if (phase === 'loading') {
    return <LoadingScreen />
  }

  if (phase === 'error' || !data || !screenProps) {
    return (
      <div className="app-shell grain items-center justify-center px-8 text-center">
        <div className="ambient" />
        <PlaneMark size={34} className="relative z-10 text-gold" />
        <div className="relative z-10">
          <h1 className="serif text-[30px] leading-tight text-ink">Год не собрался</h1>
          <p className="mt-2 text-[12px] leading-relaxed text-ink-soft">
            Попробуй открыть приложение ещё раз — данные не потеряны.
          </p>
        </div>
        <button
          type="button"
          className="gold-button relative z-10 max-w-[260px]"
          onClick={() => {
            hydrated.current = false
            setBootNonce((value) => value + 1)
          }}
        >
          Попробовать снова
        </button>
      </div>
    )
  }

  return (
    <div className="app-shell grain text-ink">
      <div className="ambient" />

      <AppHeader
        theme={theme}
        onToggleTheme={toggle}
        onClose={handleClose}
        isDemo={data.isDemo}
      />

      {index > 0 ? (
        <ProgressRail
          total={total}
          active={index}
          maxVisited={maxVisited}
          onSelect={(target) => {
            if (target <= maxVisited) goTo(target)
          }}
        />
      ) : null}

      <main
        ref={scroller}
        className="screen-scroll relative z-10 min-h-0 flex-1 overflow-y-auto"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={screenId}
            custom={direction}
            className="h-full"
            variants={{
              enter: (dir: number) => ({
                opacity: 0,
                x: dir > 0 ? 24 : -24,
                filter: 'blur(3px)',
              }),
              center: { opacity: 1, x: 0, filter: 'blur(0px)' },
              exit: (dir: number) => ({
                opacity: 0,
                x: dir > 0 ? -16 : 16,
                filter: 'blur(3px)',
              }),
            }}
            initial={reduced ? false : 'enter'}
            animate="center"
            exit={reduced ? { opacity: 0 } : 'exit'}
            transition={{ duration: reduced ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <Screen {...screenProps} />
          </motion.div>
        </AnimatePresence>
      </main>

      {index > 0 ? (
        <FooterNav
          index={index}
          total={total}
          onPrev={prev}
          onNext={next}
          prevDisabled={index === 0}
          nextHidden={isFinal}
          canSkip={canSkip && !isFinal}
          onSkip={handleSkip}
        />
      ) : null}

      <ShareSheet
        open={shareOpen}
        stats={data.stats}
        config={data.config}
        user={data.user}
        onClose={() => setShareOpen(false)}
        onNotify={notify}
      />

      <AnimatePresence>
        {toast ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="pointer-events-none absolute inset-x-0 bottom-[92px] z-[55] flex justify-center px-6"
          >
            <div className="rounded-full border border-[var(--line)] bg-[var(--bg-raised)]/95 px-4 py-2.5 text-center text-[10.5px] text-ink-soft shadow-2xl backdrop-blur">
              {toast}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {exitOpen ? (
          <motion.div
            className="absolute inset-0 z-[70] flex items-center justify-center bg-[var(--bg)] px-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="ambient" />
            <div className="relative z-10 flex flex-col items-center text-center">
              <PlaneMark size={30} className="text-gold" />
              <h2 className="serif mt-5 text-[32px] leading-tight">До встречи</h2>
              <p className="mt-2 max-w-[260px] text-[12px] leading-relaxed text-ink-soft">
                Твой Wrapped сохранён. Возвращайся, когда захочешь продолжить.
              </p>
              <button
                type="button"
                className="gold-button mt-6 max-w-[240px]"
                onClick={() => setExitOpen(false)}
              >
                Вернуться к Wrapped
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {data.isAdmin ? (
        <span className="pointer-events-none absolute right-3 top-[54px] z-40 text-[7px] uppercase tracking-[0.2em] text-ink-faint">
          admin
        </span>
      ) : null}
    </div>
  )
}

function LoadingScreen() {
  return (
    <div className="app-shell grain items-center justify-center px-8">
      <div className="ambient" />
      <motion.div
        className="relative z-10 flex flex-col items-center text-center"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative flex h-16 w-16 items-center justify-center">
          <span className="absolute inset-0 animate-ping rounded-full border border-[var(--line)] opacity-30" />
          <PlaneMark size={28} className="text-gold" />
        </div>
        <p className="kicker mt-6">Telegram Wrapped · 2026</p>
        <h1 className="serif mt-3 text-[32px] leading-tight">Собираем твой год</h1>
        <div className="mt-5 h-[2px] w-28 overflow-hidden rounded-full bg-[var(--line-faint)]">
          <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent shimmer" />
        </div>
        <p className={cn('mt-5 text-[9px] uppercase tracking-[0.24em] text-ink-faint')}>
          12 глав · личное издание
        </p>
      </motion.div>
    </div>
  )
}
