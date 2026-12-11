/** Deterministic, collision-resistant PRNG seeded from a server-issued seed. */
export type Random = () => number

function cyrb128(str: string): [number, number, number, number] {
  let h1 = 1779033703
  let h2 = 3144134277
  let h3 = 1013904242
  let h4 = 2773480762
  for (let i = 0; i < str.length; i++) {
    const k = str.charCodeAt(i)
    h1 = h2 ^ Math.imul(h1 ^ k, 597399067)
    h2 = h3 ^ Math.imul(h2 ^ k, 2869860233)
    h3 = h4 ^ Math.imul(h3 ^ k, 951274213)
    h4 = h1 ^ Math.imul(h4 ^ k, 2716044179)
  }
  h1 = Math.imul(h3 ^ (h1 >>> 18), 597399067)
  h2 = Math.imul(h4 ^ (h2 >>> 22), 2869860233)
  h3 = Math.imul(h1 ^ (h3 >>> 17), 951274213)
  h4 = Math.imul(h2 ^ (h4 >>> 19), 2716044179)
  return [(h1 ^ h2 ^ h3 ^ h4) >>> 0, (h2 ^ h1) >>> 0, (h3 ^ h1) >>> 0, (h4 ^ h1) >>> 0]
}

export function createRandom(seed: string): Random {
  let [a, b, c, d] = cyrb128(seed)
  return () => {
    a >>>= 0
    b >>>= 0
    c >>>= 0
    d >>>= 0
    let t = (a + b) | 0
    a = b ^ (b >>> 9)
    b = (c + (c << 3)) | 0
    c = (c << 21) | (c >>> 11)
    d = (d + 1) | 0
    t = (t + d) | 0
    c = (c + t) | 0
    return (t >>> 0) / 4294967296
  }
}

export const randInt = (rnd: Random, min: number, max: number): number =>
  Math.floor(min + rnd() * (max - min + 1))

export const randFloat = (rnd: Random, min: number, max: number): number => min + rnd() * (max - min)

export const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value))

export const pick = <T>(rnd: Random, items: readonly T[]): T =>
  items[Math.min(items.length - 1, Math.floor(rnd() * items.length))]

/** Distribute an integer total across weights while keeping the exact sum. */
export function distribute(total: number, weights: number[]): number[] {
  const sum = weights.reduce((acc, w) => acc + w, 0) || 1
  const raw = weights.map((w) => (w / sum) * total)
  const values = raw.map(Math.floor)
  let remainder = total - values.reduce((acc, v) => acc + v, 0)
  const order = raw
    .map((v, i) => ({ i, frac: v - Math.floor(v) }))
    .sort((x, y) => y.frac - x.frac)
  let cursor = 0
  while (remainder > 0 && order.length > 0) {
    values[order[cursor % order.length].i] += 1
    remainder -= 1
    cursor += 1
  }
  return values
}

export const sum = (values: number[]): number => values.reduce((acc, v) => acc + v, 0)
