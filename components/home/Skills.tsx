'use client'

import Link from 'next/link'
import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import Shot from '@/components/Shot'
import type { Picture } from '@/lib/types'
import s from './Skills.module.css'

export type WallBoard = { slug: string; href: string; name: string; picture: Picture; tags: string[] }
export type Skill = { name: string; match: readonly string[] }

const loadMotion = () => Promise.all([import('gsap'), import('gsap/Flip')])

/** Pick a skill and the projects that used it slide to the front of the wall. */
export default function Skills({
  skills,
  boards,
  more,
}: {
  skills: readonly Skill[]
  boards: WallBoard[]
  more: readonly string[]
}) {
  const [active, setActive] = useState(0)
  const wall = useRef<HTMLUListElement>(null)

  const uses = (board: WallBoard, skill: Skill) => board.tags.some((t) => skill.match.includes(t))
  const skill = skills[active]
  const used = boards.filter((b) => uses(b, skill))
  const rest = boards.filter((b) => !uses(b, skill))

  // Pointing at the list loads the animation, so the first pick answers at once.
  const warmUp = () => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) loadMotion().catch(() => {})
  }

  const pick = async (index: number) => {
    if (index === active) return
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (calm || !wall.current) return setActive(index)
    const motion = await loadMotion().catch(() => null)
    if (!motion || !wall.current) return setActive(index)
    const [{ gsap }, { Flip }] = motion
    gsap.registerPlugin(Flip)
    const cells = wall.current.children
    const before = Flip.getState(cells)
    flushSync(() => setActive(index))
    Flip.from(before, { targets: cells, duration: 0.45, ease: 'power3.out', overwrite: true })
  }

  return (
    <section className={s.section} id="skills" aria-labelledby="skills-title">
      <div className={s.head}>
        <h2 id="skills-title" className="heading">
          Skills
        </h2>
        <p>Pick one to see the projects I used it in.</p>
      </div>

      <ul className={`${s.names} lettering`} onPointerEnter={warmUp} onFocus={warmUp}>
        {skills.map((item, i) => (
          <li key={item.name}>
            <button type="button" className="pick" aria-pressed={i === active} onClick={() => pick(i)}>
              {item.name}
            </button>
          </li>
        ))}
      </ul>

      <div className={s.right}>
        <p className={s.count} role="status">
          <b>{skill.name}</b> in {used.length} of {boards.length} projects
        </p>
        <ul className={s.wall} ref={wall}>
          {[...used, ...rest].map((b) => (
            <li key={b.slug} className={uses(b, skill) ? undefined : s.off}>
              <Link href={b.href} aria-label={b.name} title={b.name}>
                <Shot picture={b.picture} alt="" fill sizes="(min-width: 1024px) 13vw, 24vw" />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <p className={s.more}>I also work with {more.slice(0, -1).join(', ')} and {more[more.length - 1]}.</p>
    </section>
  )
}
