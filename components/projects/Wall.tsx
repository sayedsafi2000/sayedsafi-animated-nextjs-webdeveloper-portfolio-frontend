'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { flushSync } from 'react-dom'
import Shot from '@/components/Shot'
import { kinds, type Kind } from '@/data/kinds'
import type { Picture } from '@/lib/types'
import s from './Wall.module.css'

export type WallItem = {
  slug: string
  href: string
  name: string
  what: string
  demo: boolean
  kind: Kind
  wordpress: boolean
  shot: Picture
  phone?: Picture
}

type Show = Kind | 'all'
type Built = 'any' | 'wordpress' | 'custom'

const kindIds = Object.keys(kinds) as Kind[]
const builtWith: { id: Built; name: string }[] = [
  { id: 'any', name: 'Anything' },
  { id: 'wordpress', name: 'WordPress' },
  { id: 'custom', name: 'Custom code' },
]

const fits = (item: WallItem, show: Show, built: Built) =>
  (show === 'all' || item.kind === show) && (built === 'any' || item.wordpress === (built === 'wordpress'))

/** Phone screens are cropped to 1:2, so they hang as narrow boards next to the wide ones. */
const PHONE = 0.5
const ratio = (p: Picture) => p.width / p.height

/** Every project as a board on a rail. Picking a kind slides the matching boards together. */
export default function Wall({ items }: { items: WallItem[] }) {
  const [show, setShow] = useState<Show>('all')
  const [built, setBuilt] = useState<Built>('any')
  const wall = useRef<HTMLUListElement>(null)
  const motion = useRef<typeof import('@/lib/gsap') | null>(null)

  // The address carries the choice, so a filtered list can be shared: /projects?show=stores&with=wordpress
  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const wanted = q.get('show') as Kind | null
    const how = q.get('with')
    if (wanted && kindIds.includes(wanted)) setShow(wanted)
    if (how === 'wordpress' || how === 'custom') setBuilt(how)
  }, [])

  const warmUp = () => {
    if (motion.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    import('@/lib/gsap').then((lib) => (motion.current = lib)).catch(() => {}) // the filter works without it
  }

  const pick = (nextShow: Show, nextBuilt: Built) => {
    if (nextShow === show && nextBuilt === built) return
    const lib = motion.current
    const boards = () => Array.from(wall.current?.children ?? []) as HTMLElement[]
    const before = new Map(boards().map((b) => [b.dataset.slug, b.getBoundingClientRect()]))

    flushSync(() => {
      setShow(nextShow)
      setBuilt(nextBuilt)
    })

    const q = new URLSearchParams()
    if (nextShow !== 'all') q.set('show', nextShow)
    if (nextBuilt !== 'any') q.set('with', nextBuilt)
    window.history.replaceState(null, '', q.size ? `?${q}` : window.location.pathname)

    if (!lib) return
    const moves = boards().map((b) => ({ b, from: before.get(b.dataset.slug), to: b.getBoundingClientRect() }))
    for (const { b, from, to } of moves) {
      lib.gsap.killTweensOf(b)
      if (from)
        lib.gsap.fromTo(
          b,
          { x: from.left - to.left, y: from.top - to.top },
          { x: 0, y: 0, duration: 0.45, ease: 'power3.out', clearProps: 'transform' },
        )
      else lib.gsap.fromTo(b, { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.35, ease: 'power3.out', clearProps: 'transform,opacity' })
    }
    lib.ScrollTrigger.refresh()
  }

  const count = (a: Show, b: Built) => items.filter((item) => fits(item, a, b)).length
  const visible = items.filter((item) => fits(item, show, built))

  return (
    <>
      <div className={s.filters} role="group" aria-label="Filter the projects" onPointerEnter={warmUp} onFocus={warmUp}>
        <ul className={`${s.kinds} lettering`}>
          {(['all', ...kindIds] as Show[]).map((id) => (
            <li key={id}>
              <button
                type="button"
                className="pick"
                aria-pressed={show === id}
                disabled={count(id, built) === 0}
                onClick={() => pick(id, built)}
              >
                {id === 'all' ? 'All projects' : kinds[id].plural}
              </button>
              <span className={s.count}>{count(id, built)}</span>
            </li>
          ))}
        </ul>
        <div className={s.built}>
          <span id="built-with">Built with</span>
          <ul aria-labelledby="built-with">
            {builtWith.map(({ id, name }) => (
              <li key={id}>
                <button
                  type="button"
                  className="pick"
                  aria-pressed={built === id}
                  disabled={count(show, id) === 0}
                  onClick={() => pick(show, id)}
                >
                  {name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="sr-only" role="status">
        {visible.length === 1 ? '1 project' : `${visible.length} projects`}
      </p>

      {visible.length === 0 && (
        <p className={s.empty}>
          Nothing matches both choices yet.{' '}
          <button type="button" className="link" onClick={() => pick('all', 'any')}>
            Show all projects
          </button>
        </p>
      )}

      <ul className={s.wall} ref={wall} data-wall data-few={visible.length < 4 || undefined}>
        {visible.map((item, i) => {
          const r = ratio(item.shot) + (item.phone ? PHONE : 0)
          return (
            <li
              key={item.slug}
              data-slug={item.slug}
              className={r < 1 ? s.narrow : undefined}
              style={{ '--r': r.toFixed(3), '--inner': item.phone ? 1 : 0 } as CSSProperties}
            >
              <div data-drift>
                <div className={s.boards}>
                  <div className={s.screen} style={{ '--ratio': ratio(item.shot).toFixed(3) } as CSSProperties}>
                    <Shot
                      picture={item.shot}
                      alt=""
                      fill
                      eager={i < 2}
                      sizes={r < 1 ? '(min-width: 700px) 22vw, 60vw' : '(min-width: 700px) 40vw, 72vw'}
                    />
                  </div>
                  {item.phone && (
                    <div className={s.screen} style={{ '--ratio': PHONE } as CSSProperties}>
                      <Shot picture={item.phone} alt="" fill sizes="(min-width: 700px) 11vw, 22vw" />
                    </div>
                  )}
                </div>
                <h2 className="lettering">
                  <Link href={item.href} translate="no">
                    {item.name}
                  </Link>
                  {item.demo && <span className={s.demo}>Demo</span>}
                </h2>
                <p>{item.what}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </>
  )
}
