import Link from 'next/link'
import type { CSSProperties } from 'react'
import Shot from '@/components/Shot'
import type { Project } from '@/lib/content'
import { projectHref } from '@/lib/links'
import type { ServiceArea } from '@/lib/profile'
import s from './Board.module.css'

/** Shops are used on phones, websites on wide screens, and software is one tall dashboard. */
const views: Record<string, 'phones' | 'wide' | 'tall'> = {
  'online-stores': 'phones',
  'business-websites': 'wide',
  'custom-software': 'tall',
}

const sizes = {
  phones: '(min-width: 1024px) 14vw, 28vw',
  wide: '(min-width: 1024px) 31vw, 92vw',
  tall: '422px',
}

type Props = { service: ServiceArea; points: string[]; examples: Project[] }

export default function Board({ service, points, examples }: Props) {
  const view = views[service.id] ?? 'wide'
  return (
    <section id={service.id} className={`${s.board} ${s[view]}`} aria-labelledby={`${service.id}-title`}>
      <div className={s.words}>
        <h2 id={`${service.id}-title`} className="lettering">
          {service.name}
        </h2>
        <div className={s.about}>
          <p>{service.text}</p>
          <ul className={s.points}>
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </div>

      <ul className={s.examples} aria-label={`Examples of ${service.name.toLowerCase()}`} data-slide={view === 'tall' ? -7 : 9}>
        {examples.map((p) => {
          const picture = view === 'phones' ? (p.phone ?? p.shot) : p.shot
          return (
            <li key={p.slug} style={{ '--ratio': (picture.width / picture.height).toFixed(3) } as CSSProperties}>
              <Link href={projectHref(p)}>
                <span className={s.screen}>
                  <Shot picture={picture} alt="" fill sizes={sizes[view]} />
                </span>
                <span className={s.caption}>{p.name}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
