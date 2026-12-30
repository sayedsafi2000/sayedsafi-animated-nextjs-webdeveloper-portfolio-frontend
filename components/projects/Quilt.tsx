'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { flushSync } from 'react-dom'
import Cloth from '@/components/Cloth'
import Screens from '@/components/projects/Screens'
import { kinds, type Kind } from '@/data/kinds'
import type { Check } from '@/lib/cloth'
import type { Picture } from '@/lib/types'
import s from './Quilt.module.css'

export type QuiltItem = {
  slug: string
  href: string
  name: string
  what: string
  demo: boolean
  kind: Kind
  wordpress: boolean
  check: Check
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

const fits = (item: QuiltItem, show: Show, built: Built) =>
  (show === 'all' || item.kind === show) && (built === 'any' || item.wordpress === (built === 'wordpress'))

/** Widths in twelfths of the page. Every row of the quilt is full, whatever the number of projects. */
function cut(count: number) {
  const rows = [[7, 5], [4, 4, 4], [5, 7], [4, 4, 4]]
  const widths: number[] = []
  for (let i = 0; widths.length < count; i++) {
    const left = count - widths.length
    if (left === 1) widths.push(12)
    else if (left === 2) widths.push(...(i % 2 ? [6, 6] : rows[i % 4]))
    else if (left === 4) widths.push(7, 5, 5, 7)
    else widths.push(...rows[i % 4])
  }
  return widths
}

/** Every project on a mat of its own check. Picking a kind moves the matching pieces together. */
export default function Quilt({ items }: { items: QuiltItem[] }) {
  const [show, setShow] = useState<Show>('all')
  const [built, setBuilt] = useState<Built>('any')
  const quilt = useRef<HTMLUListElement>(null)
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
    const pieces = () => Array.from(quilt.current?.children ?? []) as HTMLElement[]
    const inside = (piece: HTMLElement) => piece.firstElementChild as HTMLElement
    const before = new Map(pieces().map((p) => [p.dataset.slug, inside(p).getBoundingClientRect()]))

    flushSync(() => {
      setShow(nextShow)
      setBuilt(nextBuilt)
    })

    const q = new URLSearchParams()
    if (nextShow !== 'all') q.set('show', nextShow)
    if (nextBuilt !== 'any') q.set('with', nextBuilt)
    window.history.replaceState(null, '', q.size ? `?${q}` : window.location.pathname)

    if (!lib) return
    // The place in the quilt stays still for ScrollTrigger; what lies in it moves over from where it was.
    const moves = pieces().map((p) => ({ el: inside(p), from: before.get(p.dataset.slug), to: p.getBoundingClientRect() }))
    for (const { el, from, to } of moves) {
      lib.gsap.killTweensOf(el)
      if (from)
        lib.gsap.fromTo(
          el,
          { x: from.left - to.left, y: from.top - to.top },
          { x: 0, y: 0, duration: 0.45, ease: 'power3.out', clearProps: 'transform' },
        )
      else lib.gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power1.out', clearProps: 'opacity' })
    }
  }

  const count = (a: Show, b: Built) => items.filter((item) => fits(item, a, b)).length
  const visible = items.filter((item) => fits(item, show, built))
  const widths = cut(visible.length)

  return (
    <>
      <div className={`wrap ${s.filters}`} role="group" aria-label="Filter the projects" onPointerEnter={warmUp} onFocus={warmUp}>
        <ul className={s.kinds}>
          {(['all', ...kindIds] as Show[]).map((id) => (
            <li key={id}>
              <button
                type="button"
                aria-pressed={show === id}
                disabled={count(id, built) === 0}
                onClick={() => pick(id, built)}
              >
                {id === 'all' ? 'All projects' : kinds[id].plural} <span>{count(id, built)}</span>
              </button>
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
        <p className={`wrap ${s.empty}`}>
          Nothing matches both choices yet.{' '}
          <button type="button" className="link" onClick={() => pick('all', 'any')}>
            Show all projects
          </button>
        </p>
      )}

      <ul className={`wrap ${s.quilt}`} ref={quilt}>
        {visible.map((item, i) => (
          <li
            key={item.slug}
            data-slug={item.slug}
            data-weave
            style={{ '--width': widths[i] } as CSSProperties}
          >
            <div className={s.piece}>
              <div className={s.mat}>
                <Cloth check={item.check} />
                <div className={s.screens}>
                  <Screens
                    project={item}
                    sizes={`(min-width: 1000px) ${Math.round(widths[i] * 5.2)}rem, (min-width: 640px) 36vw, 72vw`}
                    quiet
                    eager={i < 2}
                  />
                </div>
              </div>
              <div className={s.label}>
                <h2>
                  <Link href={item.href} translate="no">
                    {item.name}
                  </Link>
                  {item.demo && <span className={s.demo}>Demo</span>}
                </h2>
                <p>{item.what}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
