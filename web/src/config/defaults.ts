import type { GenerationConfig, MetricRange } from '../types'

const range = (min: number, max: number, label: string): MetricRange => ({
  min,
  max,
  enabled: true,
  label,
})

/**
 * Fallback configuration used in demo mode and whenever the bot API is
 * unavailable. The live configuration is served by the Go bot from
 * config/stats.yaml plus administrator overrides in SQLite.
 */
export const DEFAULT_CONFIG: GenerationConfig = {
  version: 1,
  epoch: 1,
  year: 2026,
  botUsername: 'wrapped2026bot',
  greeting: 'Твоя личная история в Telegram уже ждёт тебя.',
  ranges: {
    messages_received: range(2000, 40000, 'Полученные сообщения'),
    messages_sent: range(1000, 25000, 'Отправленные сообщения'),
    visits: range(500, 3000, 'Посещения'),
    silent_visits: range(100, 1500, 'Молчаливые посещения'),
    hours: range(100, 1000, 'Часы в Telegram'),
    photos: range(30, 3000, 'Фотографии'),
    videos: range(5, 600, 'Видео'),
    gifs: range(10, 1200, 'GIF'),
    stickers: range(50, 5000, 'Стикеры'),
    voice: range(10, 1000, 'Голосовые сообщения'),
    deleted: range(5, 900, 'Удалённые сообщения'),
    new_dialogs: range(20, 400, 'Новые диалоги'),
    groups: range(3, 90, 'Группы'),
    channels: range(3, 120, 'Каналы'),
    people: range(20, 500, 'Собеседники'),
    longest_streak: range(4, 210, 'Серия активных дней'),
    longest_silence: range(2, 45, 'Период без сообщений'),
  },
  screens: [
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
  ].map((id) => ({ id, enabled: true })),
  titles: [
    {
      id: 'night_watcher',
      title: 'Ночной наблюдатель',
      description:
        'После полуночи для тебя начинается самое интересное. Ты появляешься, когда чаты затихают, и читаешь между строк.',
      affinity: { night: 3, silence: 1.2, visits: 1, sent: -0.4 },
    },
    {
      id: 'sticker_king',
      title: 'Король стикеров',
      description:
        'Зачем слова, если есть стикер? Твоя коллекция — отдельный вид искусства, а реакция всегда точнее текста.',
      affinity: { stickers: 3, emoji: 1.2, sent: 0.4 },
    },
    {
      id: 'silent_master',
      title: 'Мастер молчаливых визитов',
      description:
        'Ты умеешь быть рядом, не сказав ни слова. Заходишь, читаешь, понимаешь — и тихо уходишь.',
      affinity: { silence: 3, visits: 1.4, sent: -1.2 },
    },
    {
      id: 'soul_of_chats',
      title: 'Душа переписок',
      description:
        'В любом чате становится теплее, когда появляешься ты. Тебе отвечают быстрее, чем кому-либо.',
      affinity: { sent: 2, received: 1.4, people: 1.2, dialogs: 1 },
    },
    {
      id: 'quiet_reader',
      title: 'Тихий читатель',
      description:
        'Ты знаешь всё, но предпочитаешь наблюдать. Твоё молчание — не отсутствие, а внимание.',
      affinity: { silence: 2, received: 1.2, sent: -1.6, night: 0.6 },
    },
    {
      id: 'main_interlocutor',
      title: 'Главный собеседник',
      description:
        'С тобой не бывает неловких пауз. Ты всегда находишь тему — и доводишь диалог до утра.',
      affinity: { sent: 1.6, received: 1.8, people: 1.4, groups: 0.8 },
    },
    {
      id: 'notification_collector',
      title: 'Коллекционер уведомлений',
      description:
        'Твой телефон знает о тебе больше, чем ты сам. Каналы, группы, обсуждения — ты везде и сразу.',
      affinity: { channels: 2, groups: 1.4, visits: 1.2, sent: -0.4 },
    },
    {
      id: 'voice_companion',
      title: 'Голосовой собеседник',
      description:
        'Печатать долго — ты выбираешь голос. В твоих сообщениях слышна интонация, которой нет в тексте.',
      affinity: { voice: 3, sent: 0.6, people: 0.8 },
    },
    {
      id: 'chat_archivist',
      title: 'Архивариус чатов',
      description:
        'Ты помнишь всё: старые договорённости, любимые шутки и то, кто что обещал в мае. История чатов — твоя стихия.',
      affinity: { received: 2, people: 1.6, dialogs: 1.4, sent: 0.2 },
    },
    {
      id: 'social_battery',
      title: 'Социальная батарейка',
      description:
        'Твоей энергии хватает на всех. Новые знакомства, группы и голосовые — ты заряжаешь пространство вокруг.',
      affinity: { dialogs: 2, people: 1.6, groups: 1.6, sent: 1.2 },
    },
    {
      id: 'short_message_master',
      title: 'Мастер коротких сообщений',
      description:
        '«Ок», «да», «созвон?» — твоя суперсила в точности. Ни одного лишнего символа, ни одной лишней мысли.',
      affinity: { sent: 1.8, emoji: -0.6, voice: -1, media: -0.6 },
    },
    {
      id: 'moment_chronicler',
      title: 'Хронист моментов',
      description:
        'Ты превращаешь обычный день в архив тёплых кадров. Фото, видео, голосовые — твой год задокументирован.',
      affinity: { media: 3, photos: 1.6, voice: 0.8 },
    },
    {
      id: 'midnight_philosopher',
      title: 'Полуночный философ',
      description:
        'Самые важные мысли приходят к тебе после 23:00. В такие моменты ты пишешь длинно и честно.',
      affinity: { night: 2.2, sent: 1.4, silence: 0.8 },
    },
    {
      id: 'group_keeper',
      title: 'Хранитель групп',
      description:
        'Ты знаешь, где что обсуждают, и держишь эти места живыми. Без тебя половина чатов замолчала бы.',
      affinity: { groups: 3, people: 1, sent: 0.8 },
    },
    {
      id: 'offline_human',
      title: 'Человек вне сети',
      description:
        'Ты умеешь исчезать на неделю и возвращаться так, будто ничего не случилось. Твоё время — твоё правило.',
      affinity: { silence: 1.6, streak: -1.6, hours: -1, visits: -0.8, deleted: 0.6 },
    },
    {
      id: 'emoji_minimalist',
      title: 'Эмодзи-минималист',
      description:
        'Один точный смайлик вместо абзаца. Ты не разбрасываешься символами — каждый из них на своём месте.',
      affinity: { emoji: -1.4, sent: 1.2, stickers: -0.6, voice: -0.4 },
    },
    {
      id: 'digital_aesthete',
      title: 'Цифровой эстет',
      description:
        'Для тебя важна не громкость, а форма. Редкие стикеры, выверенные эмодзи и идеально уместные голосовые.',
      affinity: { stickers: 1.6, emoji: 1.2, media: 1, voice: 1, silence: 0.6 },
    },
  ],
}

export const SCREEN_META: Record<string, { title: string; kicker: string }> = {
  cover: { title: 'Твой 2026', kicker: 'Telegram Wrapped' },
  messages: { title: 'Сообщения', kicker: 'Слово за слово' },
  silent: { title: 'Ты просто проверял', kicker: 'Тихие визиты' },
  time: { title: 'Время, проведённое здесь', kicker: 'Часы и минуты' },
  activity: { title: 'Твой год в цифрах', kicker: 'Активность' },
  timeofday: { title: 'Твой час', kicker: 'Ритм дня' },
  media: { title: 'Медиа', kicker: 'Кадры года' },
  emoji: { title: 'Эмодзи года', kicker: 'Эмоции' },
  social: { title: 'Круг общения', kicker: 'Люди' },
  records: { title: 'Рекорды года', kicker: 'Крайности' },
  character: { title: 'Твой характер', kicker: 'Персональный итог' },
  comparison: { title: 'Как это выглядит со стороны', kicker: 'Сравнение' },
  final: { title: 'Вот таким был твой 2026', kicker: 'Финал' },
}

export const BOT_USERNAME_FALLBACK = DEFAULT_CONFIG.botUsername
