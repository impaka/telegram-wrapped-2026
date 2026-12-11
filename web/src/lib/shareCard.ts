import type { GenerationConfig, WrappedStats } from '../types'
import { formatNumber } from '../statistics/format'

const W = 1080
const H = 1920

const INK = '#F2E9DC'
const GOLD = '#D6BE98'
const OBSIDIAN = '#0B0B0A'

function setTracking(ctx: CanvasRenderingContext2D, value: number): void {
  const candidate = ctx as CanvasRenderingContext2D & { letterSpacing?: string }
  if ('letterSpacing' in candidate) candidate.letterSpacing = `${value}px`
}

function font(ctx: CanvasRenderingContext2D, weight: number, size: number, family: 'serif' | 'sans', italic = false): void {
  const stack =
    family === 'serif'
      ? '"Cormorant Garamond", Georgia, serif'
      : '"Inter Variable", "Inter", system-ui, sans-serif'
  ctx.font = `${italic ? 'italic ' : ''}${weight} ${size}px ${stack}`
}

function fitFont(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  startSize: number,
  weight: number,
  family: 'serif' | 'sans',
  tracking = 0,
): number {
  let size = startSize
  do {
    font(ctx, weight, size, family)
    setTracking(ctx, tracking)
    if (ctx.measureText(text).width <= maxWidth) break
    size -= 2
  } while (size > 18)
  return size
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 2,
): string[] {
  const words = text.split(' ')
  const lines: string[] = []
  let current = ''
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word
    if (ctx.measureText(candidate).width > maxWidth && current) {
      lines.push(current)
      current = word
      if (lines.length === maxLines - 1) break
    } else {
      current = candidate
    }
  }
  if (lines.length < maxLines && current) lines.push(current)
  return lines
}

function goldGradient(ctx: CanvasRenderingContext2D, y: number): CanvasGradient {
  const gradient = ctx.createLinearGradient(0, y - 160, 0, y + 40)
  gradient.addColorStop(0, '#FFF9ED')
  gradient.addColorStop(0.45, '#F0DFC2')
  gradient.addColorStop(0.78, '#D6BE98')
  gradient.addColorStop(1, '#A98C64')
  return gradient
}

function drawRing(ctx: CanvasRenderingContext2D, cx: number, cy: number, radius: number): void {
  ctx.save()
  ctx.strokeStyle = 'rgba(214, 190, 152, 0.34)'
  ctx.lineWidth = 1.2
  ctx.beginPath()
  ctx.arc(cx, cy, radius, 0, Math.PI * 2)
  ctx.stroke()

  ctx.strokeStyle = 'rgba(214, 190, 152, 0.16)'
  ctx.setLineDash([2, 8])
  ctx.beginPath()
  ctx.arc(cx, cy, radius - 20, 0, Math.PI * 2)
  ctx.stroke()
  ctx.setLineDash([])

  ctx.strokeStyle = 'rgba(242, 233, 220, 0.08)'
  ctx.beginPath()
  ctx.arc(cx, cy, radius - 48, 0, Math.PI * 2)
  ctx.stroke()

  const caption = 'TELEGRAM WRAPPED · 2026 · ЛИЧНОЕ ИЗДАНИЕ · '
  ctx.save()
  ctx.translate(cx, cy)
  font(ctx, 400, 17, 'sans')
  setTracking(ctx, 7)
  ctx.fillStyle = 'rgba(242, 233, 220, 0.45)'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  let angle = -Math.PI / 2
  for (const char of [...caption]) {
    const charWidth = ctx.measureText(char).width
    const step = charWidth / (radius - 5)
    ctx.save()
    ctx.rotate(angle + step / 2)
    ctx.fillText(char, 0, -(radius - 5))
    ctx.restore()
    angle += step
  }
  setTracking(ctx, 0)
  ctx.restore()
}

function drawPlane(ctx: CanvasRenderingContext2D, cx: number, cy: number, scale: number): void {
  ctx.save()
  ctx.translate(cx - 160 * scale, cy - 140 * scale)
  ctx.scale(scale, scale)

  const top = ctx.createLinearGradient(40, 40, 300, 200)
  top.addColorStop(0, '#FFF6E3')
  top.addColorStop(0.5, '#E6CFA7')
  top.addColorStop(1, '#B7986B')

  const side = ctx.createLinearGradient(300, 40, 210, 260)
  side.addColorStop(0, '#DEC7A2')
  side.addColorStop(0.6, '#BEA076')
  side.addColorStop(1, '#7D6448')

  const dark = ctx.createLinearGradient(170, 190, 230, 270)
  dark.addColorStop(0, '#9A7C55')
  dark.addColorStop(1, '#4F3F2D')

  // soft glow
  ctx.save()
  ctx.shadowColor = 'rgba(214, 190, 152, 0.4)'
  ctx.shadowBlur = 48
  ctx.fillStyle = 'rgba(214, 190, 152, 0.2)'
  ctx.beginPath()
  ctx.moveTo(310, 34)
  ctx.lineTo(34, 146)
  ctx.lineTo(166, 180)
  ctx.lineTo(190, 256)
  ctx.lineTo(236, 202)
  ctx.lineTo(310, 234)
  ctx.closePath()
  ctx.fill()
  ctx.restore()

  ctx.fillStyle = top
  ctx.beginPath()
  ctx.moveTo(310, 34)
  ctx.lineTo(34, 146)
  ctx.lineTo(166, 180)
  ctx.closePath()
  ctx.fill()

  ctx.fillStyle = side
  ctx.beginPath()
  ctx.moveTo(310, 34)
  ctx.lineTo(166, 180)
  ctx.lineTo(190, 256)
  ctx.lineTo(236, 202)
  ctx.lineTo(310, 234)
  ctx.closePath()
  ctx.fill()

  ctx.fillStyle = dark
  ctx.beginPath()
  ctx.moveTo(166, 180)
  ctx.lineTo(190, 256)
  ctx.lineTo(204, 194)
  ctx.closePath()
  ctx.fill()

  ctx.strokeStyle = 'rgba(255, 250, 238, 0.3)'
  ctx.lineWidth = 1.2
  ctx.beginPath()
  ctx.moveTo(310, 34)
  ctx.lineTo(166, 180)
  ctx.stroke()

  ctx.restore()
}

function drawGrain(ctx: CanvasRenderingContext2D): void {
  ctx.save()
  for (let i = 0; i < 3200; i++) {
    const x = Math.random() * W
    const y = Math.random() * H
    const alpha = Math.random() * 0.035
    ctx.fillStyle = Math.random() > 0.5 ? `rgba(255,255,255,${alpha})` : `rgba(0,0,0,${alpha * 1.5})`
    ctx.fillRect(x, y, 1.4, 1.4)
  }
  ctx.restore()
}

export async function renderShareCard(stats: WrappedStats, config: GenerationConfig): Promise<string> {
  try {
    await Promise.all([
      document.fonts.load('300 190px "Cormorant Garamond"'),
      document.fonts.load('400 60px "Cormorant Garamond"'),
      document.fonts.load('italic 400 56px "Cormorant Garamond"'),
      document.fonts.load('400 28px "Inter Variable"'),
      document.fonts.load('500 26px "Inter Variable"'),
    ])
    await document.fonts.ready
  } catch {
    /* fonts fall back gracefully */
  }

  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas is not supported')

  // background
  ctx.fillStyle = OBSIDIAN
  ctx.fillRect(0, 0, W, H)

  const halo = ctx.createRadialGradient(W / 2, 420, 40, W / 2, 420, 760)
  halo.addColorStop(0, 'rgba(214, 190, 152, 0.19)')
  halo.addColorStop(0.5, 'rgba(214, 190, 152, 0.06)')
  halo.addColorStop(1, 'rgba(11, 11, 10, 0)')
  ctx.fillStyle = halo
  ctx.fillRect(0, 0, W, H)

  const bottom = ctx.createRadialGradient(W / 2, H + 120, 50, W / 2, H + 120, 850)
  bottom.addColorStop(0, 'rgba(155, 128, 97, 0.12)')
  bottom.addColorStop(1, 'rgba(11, 11, 10, 0)')
  ctx.fillStyle = bottom
  ctx.fillRect(0, 0, W, H)

  drawGrain(ctx)

  // editorial frame
  ctx.strokeStyle = 'rgba(214, 190, 152, 0.16)'
  ctx.lineWidth = 1
  ctx.strokeRect(46, 46, W - 92, H - 92)
  ctx.strokeStyle = 'rgba(214, 190, 152, 0.35)'
  ;[
    [46, 46],
    [W - 46, 46],
    [46, H - 46],
    [W - 46, H - 46],
  ].forEach(([x, y]) => {
    ctx.beginPath()
    ctx.moveTo(x - 14, y)
    ctx.lineTo(x + 14, y)
    ctx.moveTo(x, y - 14)
    ctx.lineTo(x, y + 14)
    ctx.stroke()
  })

  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'

  // header
  drawPlane(ctx, W / 2, 122, 0.36)
  font(ctx, 500, 25, 'sans')
  setTracking(ctx, 12)
  ctx.fillStyle = GOLD
  ctx.fillText('TELEGRAM WRAPPED', W / 2, 214)

  font(ctx, 400, 15, 'sans')
  setTracking(ctx, 7)
  ctx.fillStyle = 'rgba(166, 161, 154, 0.8)'
  ctx.fillText('ЛИЧНОЕ ИЗДАНИЕ · MMXXVI', W / 2, 248)
  setTracking(ctx, 0)

  const lineGradient = ctx.createLinearGradient(120, 0, W - 120, 0)
  lineGradient.addColorStop(0, 'rgba(214, 190, 152, 0)')
  lineGradient.addColorStop(0.5, 'rgba(214, 190, 152, 0.5)')
  lineGradient.addColorStop(1, 'rgba(214, 190, 152, 0)')
  ctx.strokeStyle = lineGradient
  ctx.beginPath()
  ctx.moveTo(120, 288)
  ctx.lineTo(W - 120, 288)
  ctx.stroke()

  // title
  font(ctx, 300, 104, 'serif')
  setTracking(ctx, -1)
  ctx.fillStyle = INK
  ctx.fillText('Твой', W / 2, 400)

  const yearGradient = goldGradient(ctx, 560)
  font(ctx, 300, 196, 'serif')
  setTracking(ctx, -4)
  ctx.fillStyle = yearGradient
  ctx.fillText('2026', W / 2, 574)
  setTracking(ctx, 0)

  font(ctx, 400, 30, 'serif', true)
  ctx.fillStyle = 'rgba(242, 233, 220, 0.55)'
  ctx.fillText('год, который остался в сообщениях', W / 2, 630)

  // seal
  drawRing(ctx, W / 2, 900, 178)
  drawPlane(ctx, W / 2, 870, 0.62)

  font(ctx, 500, 12, 'sans')
  setTracking(ctx, 6)
  ctx.fillStyle = 'rgba(166, 161, 154, 0.55)'
  ctx.fillText('ТВОЁ ЗВАНИЕ ГОДА', W / 2, 1132)
  setTracking(ctx, 0)

  // character title
  font(ctx, 400, 60, 'serif', true)
  setTracking(ctx, -0.5)
  ctx.fillStyle = goldGradient(ctx, 1290)
  const lines = wrapLines(ctx, stats.character.title, 860, 2)
  const titleFont = fitFont(ctx, lines[0] ?? '', 860, 62, 400, 'serif', -0.5)
  font(ctx, 400, titleFont, 'serif', true)
  lines.forEach((line, i) => {
    ctx.fillText(line, W / 2, 1205 + i * 64)
  })
  setTracking(ctx, 0)

  // stats
  const highlights = stats.highlights.slice(0, 3)
  const columns = [W / 2 - 300, W / 2, W / 2 + 300]
  ctx.strokeStyle = 'rgba(214, 190, 152, 0.14)'
  ctx.beginPath()
  ctx.moveTo(150, 1352)
  ctx.lineTo(W - 150, 1352)
  ctx.stroke()

  highlights.forEach((highlight, index) => {
    const cx = columns[index]
    ctx.save()
    const valueSize = fitFont(ctx, highlight.value, 260, 58, 300, 'serif', -1)
    font(ctx, 300, valueSize, 'serif')
    setTracking(ctx, -1)
    ctx.fillStyle = INK
    ctx.textAlign = 'center'
    ctx.fillText(highlight.value, cx, 1450)
    setTracking(ctx, 4)
    font(ctx, 500, 13, 'sans')
    ctx.fillStyle = 'rgba(166, 161, 154, 0.8)'
    const label = highlight.label.toUpperCase()
    const labelSize = fitFont(ctx, label, 220, 13, 500, 'sans', 4)
    font(ctx, 500, labelSize, 'sans')
    setTracking(ctx, 4)
    ctx.fillText(label, cx, 1492)
    setTracking(ctx, 0)
    ctx.restore()
  })

  // quote + footer
  ctx.strokeStyle = 'rgba(214, 190, 152, 0.14)'
  ctx.beginPath()
  ctx.moveTo(150, 1592)
  ctx.lineTo(W - 150, 1592)
  ctx.stroke()

  font(ctx, 400, 31, 'serif', true)
  ctx.fillStyle = 'rgba(242, 233, 220, 0.62)'
  ctx.fillText('Спасибо, что был с нами в этом году', W / 2, 1660)

  drawPlane(ctx, W / 2, 1742, 0.2)

  font(ctx, 500, 27, 'sans')
  setTracking(ctx, 3)
  ctx.fillStyle = GOLD
  ctx.fillText(`@${config.botUsername}`, W / 2, 1798)
  setTracking(ctx, 1)

  font(ctx, 400, 18, 'sans')
  ctx.fillStyle = 'rgba(166, 161, 154, 0.6)'
  ctx.fillText('Собери свой Wrapped 2026 в Telegram', W / 2, 1832)

  // small honesty line
  font(ctx, 400, 12, 'sans')
  ctx.fillStyle = 'rgba(166, 161, 154, 0.35)'
  ctx.fillText('Развлекательная статистика · не данные Telegram', W / 2, 1856)

  return canvas.toDataURL('image/png')
}

export function downloadCard(dataUrl: string, stats: WrappedStats): void {
  const link = document.createElement('a')
  link.href = dataUrl
  link.download = `telegram-wrapped-2026-${formatNumber(stats.messages.sent).replace(/\u202f/g, '')}.png`
  document.body.appendChild(link)
  link.click()
  link.remove()
}
