import type { CSSProperties } from 'react'

/**
 * A check, written down the way weavers do it: which colour, for how many
 * threads. The same list runs downwards (the warp) and across (the weft).
 * Threads cross one by one with `plain`, otherwise in the diagonal of a twill.
 */
export type Threads = readonly (readonly [colour: string, count: number])[]
export type Check = { threads: Threads; plain?: true }

/** Width of one thread in CSS pixels, and in pixels of the drawn cloth, so that it stays sharp on dense screens. */
export const THREAD = 1
export const THREAD_PIXELS = 2

const width = (check: Check) => check.threads.reduce((sum, [, count]) => sum + count, 0)

export const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))

/** A short name for a check. It changes with everything that is drawn, so browsers may keep the cloth forever. */
export function nameOf(check: Check) {
  const text = JSON.stringify([check.threads, Boolean(check.plain), THREAD_PIXELS])
  let h = 2166136261
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619)
  return (h >>> 0).toString(36)
}

export const tile = (check: Check, part: 'warp' | 'weft') => `/cloth/${nameOf(check)}-${part}.png`

/** The colour of the cloth from far away. It stands in until the threads have arrived. */
function fromAfar(check: Check) {
  const sum = [0, 0, 0]
  check.threads.forEach(([colour, count]) => rgb(colour).forEach((v, i) => (sum[i] += v * count)))
  return `rgb(${sum.map((v) => Math.round(v / width(check))).join(' ')})`
}

export const clothValues = (check: Check) => ({
  warp: `url(${tile(check, 'warp')})`,
  weft: `url(${tile(check, 'weft')})`,
  tile: `${width(check) * THREAD}px`,
  afar: fromAfar(check),
})

/** What components/Cloth.tsx needs to show the cloth of a project. */
export function clothStyle(check: Check) {
  const { warp, weft, tile, afar } = clothValues(check)
  return { '--warp': warp, '--weft': weft, '--tile': tile, '--afar': afar } as CSSProperties
}

/** A whole check on a small patch, where single threads would be too fine to see. */
export function patch(check: Check) {
  const stripes = (alpha: number) => {
    let at = 0
    return check.threads
      .map(([colour, count]) => {
        const from = at
        at += (count / width(check)) * 100
        return `rgb(${rgb(colour).join(' ')} / ${alpha}) ${from.toFixed(2)}% ${at.toFixed(2)}%`
      })
      .join(', ')
  }
  return `linear-gradient(${stripes(0.5)}), linear-gradient(90deg, ${stripes(1)})`
}
