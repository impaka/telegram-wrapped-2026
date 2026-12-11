const nbsp = '\u202f'

export function formatNumber(n: number): string {
  return Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, nbsp)
}

export function formatDecimal(n: number, digits = 1): string {
  return n.toFixed(digits).replace('.', ',')
}

export function formatShort(n: number): string {
  if (n >= 1_000_000) return `${formatDecimal(n / 1_000_000, 1)} млн`
  if (n >= 10_000) return `${formatDecimal(n / 1000, 1)} тыс.`
  return formatNumber(n)
}

export function plural(n: number, one: string, few: string, many: string): string {
  const mod10 = Math.abs(n) % 10
  const mod100 = Math.abs(n) % 100
  if (mod10 === 1 && mod100 !== 11) return one
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few
  return many
}

export function messagesWord(n: number): string {
  return plural(n, 'сообщение', 'сообщения', 'сообщений')
}

export function daysWord(n: number): string {
  return plural(n, 'день', 'дня', 'дней')
}

export function hoursWord(n: number): string {
  return plural(n, 'час', 'часа', 'часов')
}

export function minutesWord(n: number): string {
  return plural(n, 'минута', 'минуты', 'минут')
}

export function percent(n: number): string {
  return `${Math.round(n)}%`
}

const MONTHS_GENITIVE = [
  'январе',
  'феврале',
  'марте',
  'апреле',
  'мае',
  'июне',
  'июле',
  'августе',
  'сентябре',
  'октябре',
  'ноябре',
  'декабре',
]

const MONTHS_NOMINATIVE = [
  'Январь',
  'Февраль',
  'Март',
  'Апрель',
  'Май',
  'Июнь',
  'Июль',
  'Август',
  'Сентябрь',
  'Октябрь',
  'Ноябрь',
  'Декабрь',
]

const MONTHS_SHORT = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек']

export const monthGenitive = (index: number): string => MONTHS_GENITIVE[index] ?? ''
export const monthName = (index: number): string => MONTHS_NOMINATIVE[index] ?? ''
export const monthShort = (index: number): string => MONTHS_SHORT[index] ?? ''

const MONTHS_LOWER = [
  'января',
  'февраля',
  'марта',
  'апреля',
  'мая',
  'июня',
  'июля',
  'августа',
  'сентября',
  'октября',
  'ноября',
  'декабря',
]

export function formatDayMonth(day: number, monthIndex: number): string {
  return `${day} ${MONTHS_LOWER[monthIndex] ?? ''}`
}

export function formatHour(hour: number): string {
  return `${String(hour).padStart(2, '0')}:00`
}
