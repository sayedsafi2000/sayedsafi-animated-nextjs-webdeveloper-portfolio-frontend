import { kurta, projectChecks, shirt, spare } from '@/data/checks'
import { nameOf } from '@/lib/cloth'
import { weave } from '@/lib/weave'

/** Every cloth on the site, woven once during the build from the threads in data/checks.ts. */
export const dynamic = 'force-static'
export const dynamicParams = false

const all = [shirt.day, shirt.night, kurta.day, kurta.night, spare, ...Object.values(projectChecks)]

export const generateStaticParams = () =>
  all.flatMap((check) => ['warp', 'weft'].map((part) => ({ tile: `${nameOf(check)}-${part}.png` })))

export function GET(_: Request, { params }: { params: { tile: string } }) {
  const [name, part] = params.tile.replace('.png', '').split('-')
  const check = all.find((c) => nameOf(c) === name)
  if (!check || (part !== 'warp' && part !== 'weft')) return new Response('No such cloth', { status: 404 })
  return new Response(new Uint8Array(weave(check, part)), {
    headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=31536000, immutable' },
  })
}
