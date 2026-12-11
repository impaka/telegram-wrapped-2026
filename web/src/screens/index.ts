import type { ScreenComponent } from './types'
import { CoverScreen } from './CoverScreen'
import { MessagesScreen } from './MessagesScreen'
import { SilentVisitsScreen } from './SilentVisitsScreen'
import { TimeScreen } from './TimeScreen'
import { ActivityScreen } from './ActivityScreen'
import { TimeOfDayScreen } from './TimeOfDayScreen'
import { MediaScreen } from './MediaScreen'
import { EmojiScreen } from './EmojiScreen'
import { SocialScreen } from './SocialScreen'
import { RecordsScreen } from './RecordsScreen'
import { CharacterScreen } from './CharacterScreen'
import { ComparisonScreen } from './ComparisonScreen'
import { FinalScreen } from './FinalScreen'

export const SCREEN_ORDER = [
  'cover',
  'messages',
  'silent',
  'time',
  'activity',
  'timeofday',
  'media',
  'emoji',
  'social',
  'records',
  'character',
  'comparison',
  'final',
] as const

export const SCREEN_REGISTRY: Record<string, ScreenComponent> = {
  cover: CoverScreen,
  messages: MessagesScreen,
  silent: SilentVisitsScreen,
  time: TimeScreen,
  activity: ActivityScreen,
  timeofday: TimeOfDayScreen,
  media: MediaScreen,
  emoji: EmojiScreen,
  social: SocialScreen,
  records: RecordsScreen,
  character: CharacterScreen,
  comparison: ComparisonScreen,
  final: FinalScreen,
}
