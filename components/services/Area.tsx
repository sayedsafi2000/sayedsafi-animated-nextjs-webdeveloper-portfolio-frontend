import Link from 'next/link'
import type { CSSProperties } from 'react'
import Cloth from '@/components/Cloth'
import Shot from '@/components/Shot'
import { patch } from '@/lib/cloth'
import type { Project } from '@/lib/content'
import { projectHref } from '@/lib/links'
import type { ServiceArea } from '@/lib/profile'
import s from './Area.module.css'

/** Shops are used on phones, websites on wide screens, and software is one tall dashboard. */
const views: Record<string, 'phones' | 'wide' | 'tall'> = {
  'online-stores': 'phones',
  'business-websites': 'wide',
  'custom-software': 'tall',
}

const sizes = {
  phones: '(min-width: 1000px) 16vw, 28vw',
  wide: '(min-width: 760px) 30vw, 92vw',
  tall: '422px',
}

type Props = { service: ServiceArea; points: string[]; examples: Project[] }

/** One service on the cloth of its first example. */
export default function Area({ service, points, examples }: Props) {
  const view = views[service.id] ?? 'wide'
  const check = examples[0]?.check
  const cloth = check && (
    <div className={s.cloth} data-weave>
      <Cloth check={check} />
    </div>
  )
  return (
    <section
      id={service.id}
      className={`wrap ${s.area} ${s[view]}`}
      style={check && ({ '--patch': patch(check) } as CSSProperties)}
      aria-labelledby={`${service.id}-title`}
    >
      {view === 'phones' && cloth}
      <div className={s.words}>
        <h2 id={`${service.id}-title`} className="heading">
          {service.name}
        </h2>
        <div>
          <p>{service.text}</p>
          <ul className={s.points}>
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className={s.board}>
        {view !== 'phones' && cloth}
        <ul className={s.examples} aria-label={`Examples of ${service.name.toLowerCase()}`}>
          {examples.map((p, i) => {
            const picture = view === 'phones' ? (p.phone ?? p.shot) : p.shot
            return (
              <li key={p.slug} data-slide={view === 'tall' ? -8 : 6 + i * 5}>
                <Link href={projectHref(p)}>
                  <span className={s.screen} style={{ aspectRatio: picture.width / picture.height }}>
                    <Shot picture={picture} alt="" fill sizes={sizes[view]} />
                  </span>
                  <span className={s.name} translate="no">
                    {p.name}
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
