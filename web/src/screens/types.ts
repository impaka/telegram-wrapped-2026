import type { GenerationConfig, TelegramUser, WrappedStats } from '../types'

export interface ScreenProps {
  stats: WrappedStats
  config: GenerationConfig
  user: TelegramUser
  index: number
  total: number
  skipSignal: number
  hasProgress: boolean
  onStart: (mode: 'start' | 'continue') => void
  onShare: () => void
  onReplay: () => void
  onInvite: () => void
}

export type ScreenComponent = (props: ScreenProps) => React.JSX.Element
