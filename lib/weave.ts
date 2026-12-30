import { deflateSync } from 'node:zlib'
import { rgb, THREAD_PIXELS as T, type Check } from '@/lib/cloth'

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
  // Every colour twice: one side of a thread catches the light, the other is darker. Entry 0 is "no thread here".
  const colours = check.threads.map(([hex]) => rgb(hex))
  // White gets a cool shadow, otherwise it looks grey and unwashed.
  const shade = (c: number[]) => (Math.min(...c) > 240 ? [239, 243, 252] : c.map((v) => Math.round(v * 0.92)))
  const palette = [[0, 0, 0], ...colours, ...colours.map(shade)]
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
      rows[y * (size + 1) + 1 + x] = across === 0 ? own : own + colours.length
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
