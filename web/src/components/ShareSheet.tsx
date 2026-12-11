import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import type { GenerationConfig, TelegramUser, WrappedStats } from '../types'
import { downloadCard, renderShareCard } from '../lib/shareCard'
import { sendShareCard } from '../lib/api'
import { haptic, initData as getInitData, isInsideTelegram, openTelegramLink } from '../lib/telegram'
import { Download, Close, Share, TelegramGlyph, ArrowUpRight } from './Icons'

interface ShareSheetProps {
  open: boolean
  stats: WrappedStats
  config: GenerationConfig
  user: TelegramUser
  onClose: () => void
  onNotify: (message: string) => void
}

export function ShareSheet({ open, stats, config, user, onClose, onNotify }: ShareSheetProps) {
  const reduced = useReducedMotion()
  const [dataUrl, setDataUrl] = useState<string | null>(null)
  const [rendering, setRendering] = useState(false)
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState<string | null>(null)

  const deepLink = useMemo(
    () => `https://t.me/${config.botUsername}?startapp=ref_${user.id}`,
    [config.botUsername, user.id],
  )

  useEffect(() => {
    if (!open) return
    let cancelled = false
    setRendering(true)
    setStatus(null)
    renderShareCard(stats, config)
      .then((url) => {
        if (!cancelled) setDataUrl(url)
      })
      .catch(() => {
        if (!cancelled) onNotify('Не удалось подготовить карточку')
      })
      .finally(() => {
        if (!cancelled) setRendering(false)
      })
    return () => {
      cancelled = true
    }
  }, [open, stats, config, onNotify])

  const handleSend = async () => {
    if (!dataUrl) return
    const telegramData = getInitData()
    if (!telegramData) {
      downloadCard(dataUrl, stats)
      setStatus('Приложение открыто вне Telegram — карточка сохранена на устройство.')
      haptic('light')
      return
    }
    setSending(true)
    setStatus(null)
    const result = await sendShareCard(telegramData, dataUrl)
    setSending(false)
    if (result.ok) {
      setStatus('Карточка отправлена тебе в Telegram.')
      haptic('success')
    } else {
      setStatus(result.message ?? 'Не удалось отправить карточку. Попробуй скачать её.')
      haptic('warning')
    }
  }

  const handleDownload = () => {
    if (!dataUrl) return
    downloadCard(dataUrl, stats)
    haptic('light')
    onNotify('Карточка сохранена')
  }

  const handleInvite = () => {
    haptic('light')
    const text = 'Я собрал свой Telegram Wrapped 2026. А ты?'
    const shareUrl = `https://t.me/share/url?url=${encodeURIComponent(deepLink)}&text=${encodeURIComponent(text)}`
    if (isInsideTelegram()) openTelegramLink(shareUrl)
    else window.open(shareUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="absolute inset-0 z-50 flex items-end justify-center sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <button
            type="button"
            aria-label="Закрыть"
            className="absolute inset-0 bg-black/65 backdrop-blur-[6px]"
            onClick={onClose}
          />
          <motion.div
            className="relative z-10 w-full max-w-[520px] overflow-hidden rounded-t-[28px] border-t border-[var(--line)] bg-[var(--bg)] px-5 pb-6 pt-3 sm:rounded-[28px] sm:border"
            initial={reduced ? false : { y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { y: 30, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ boxShadow: '0 -30px 80px rgba(0,0,0,0.5)' }}
          >
            <div className="mx-auto mb-3 h-1 w-9 rounded-full bg-[var(--line-strong)]" />
            <div className="flex items-center justify-between">
              <div>
                <div className="kicker">Итоговая карточка</div>
                <h2 className="serif mt-1 text-[24px] leading-none text-ink">Поделиться результатами</h2>
              </div>
              <button type="button" className="icon-button !h-9 !w-9" onClick={onClose} aria-label="Закрыть">
                <Close size={15} />
              </button>
            </div>

            <div className="mt-4 flex justify-center">
              <div
                className="relative w-[46%] min-w-[160px] max-w-[208px] overflow-hidden rounded-[16px] border border-[var(--line)] bg-[var(--bg-elevated)]"
                style={{ aspectRatio: '9 / 16', boxShadow: '0 22px 50px rgba(0,0,0,0.4)' }}
              >
                {dataUrl ? (
                  <motion.img
                    src={dataUrl}
                    alt="Итоговая карточка Telegram Wrapped 2026"
                    className="h-full w-full object-cover"
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-3 px-4 text-center">
                    <div className="h-8 w-8 animate-pulse rounded-full bg-[var(--surface-strong)]" />
                    <span className="text-[9px] uppercase tracking-[0.2em] text-ink-faint">
                      {rendering ? 'Собираем карточку' : 'Нет превью'}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-4 space-y-2.5">
              <button
                type="button"
                className="gold-button"
                onClick={handleSend}
                disabled={!dataUrl || sending}
                style={{ opacity: !dataUrl || sending ? 0.6 : 1 }}
              >
                {sending ? (
                  <span className="text-[13px]">Отправляем…</span>
                ) : (
                  <>
                    <Share size={16} />
                    <span>Отправить в Telegram</span>
                  </>
                )}
              </button>
              <div className="flex gap-2.5">
                <button
                  type="button"
                  className="ghost-button flex-1"
                  onClick={handleDownload}
                  disabled={!dataUrl}
                  style={{ opacity: dataUrl ? 1 : 0.5 }}
                >
                  <Download size={15} />
                  <span>Скачать PNG</span>
                </button>
                <button type="button" className="ghost-button flex-1" onClick={handleInvite}>
                  <ArrowUpRight size={15} />
                  <span>Пригласить друга</span>
                </button>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2.5 text-[9px] leading-relaxed text-ink-faint">
              <TelegramGlyph size={13} className="mt-0.5 shrink-0 text-gold/70" />
              <p>
                Карточка создаётся без твоего имени, username и Telegram ID. Внутри — только
                звание, три показателя и ссылка на бота.
              </p>
            </div>

            {status ? (
              <motion.p
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-center text-[10px] leading-relaxed text-ink-soft"
              >
                {status}
              </motion.p>
            ) : null}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
