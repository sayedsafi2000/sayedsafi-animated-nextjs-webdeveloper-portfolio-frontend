import { deflateSync } from 'node:zlib'
import type { Check } from '@/lib/cloth'

/** Pixels per thread. Cloth is shown at half this size, so it stays sharp on dense screens. */
const T = 3

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  return c >>> 0
})

function chunk(type: string, data: Buffer) {
  const body = Buffer.concat([Buffer.from(type, 'latin1'), data])
  let crc = 0xffffffff
  for (let i = 0; i < body.length; i++) crc = crcTable[(crc ^ body[i]) & 255] ^ (crc >>> 8)
  const out = Buffer.alloc(body.length + 8)
  out.writeUInt32BE(data.length, 0)
  body.copy(out, 4)
  out.writeUInt32BE((crc ^ 0xffffffff) >>> 0, body.length + 4)
  return out
}

/** One repeat of a check as a PNG with only the warp or only the weft. Laid on each other they are the whole cloth. */
export function weave(check: Check, part: 'warp' | 'weft'): Buffer {
  // Every colour twice: the middle of a thread catches the light, its edges are darker. Entry 0 is "no thread here".
  const colours = check.threads.map(([hex]) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)))
  const palette = [[0, 0, 0], ...colours, ...colours.map((c) => c.map((v) => Math.round(v * 0.9)))]
  const thread = check.threads.flatMap(([, count], i) => Array<number>(count).fill(i + 1))
  const size = thread.length * T
  const warpOnTop = check.plain
    ? (x: number, y: number) => (x + y) % 2 === 0
    : (x: number, y: number) => (((x - y) % 4) + 4) % 4 < 2

  const rows = Buffer.alloc((size + 1) * size)
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = Math.floor(x / T)
      const j = Math.floor(y / T)
      if (warpOnTop(i, j) !== (part === 'warp')) continue
      const [own, across] = part === 'warp' ? [thread[i], x % T] : [thread[j], y % T]
      rows[y * (size + 1) + 1 + x] = across === 1 ? own : own + colours.length
    }
  }

  const head = Buffer.alloc(13)
  head.writeUInt32BE(size, 0)
  head.writeUInt32BE(size, 4)
  head.set([8, 3, 0, 0, 0], 8) // 8 bits per pixel, colours from the palette
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', head),
    chunk('PLTE', Buffer.from(palette.flat())),
    chunk('tRNS', Buffer.from([0])),
    chunk('IDAT', deflateSync(rows, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
}
