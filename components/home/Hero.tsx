import Link from 'next/link'
import type { CSSProperties } from 'react'
import Cloth from '@/components/Cloth'
import Safi from '@/components/Safi'
import Shot from '@/components/Shot'
import { clothStyle } from '@/lib/cloth'
import type { Project } from '@/lib/content'
import { profile, whatsappLink } from '@/lib/profile'
import s from './Hero.module.css'

/** The projects that are woven into the cloth behind Safi. Each takes one of the white rows of the shirt. */
const shuttles = [
  { slug: 'musafir-store', row: 1 },
  { slug: 'pristine-press', row: 5 },
  { slug: 'meiselman-registry', row: 3 },
  { slug: 'cbecbd', row: 7 },
]

export default function Hero({ projects }: { projects: Project[] }) {
  const passes = shuttles.flatMap(({ slug, row }) => {
    const project = projects.find((p) => p.slug === slug)
    return project ? [{ project, row: { '--row': row } as CSSProperties }] : []
  })

  return (
    <section className={s.hero} id="hero" aria-labelledby="hero-name">
      <div className={s.stage}>
        <div className={s.words}>
          <h1 id="hero-name">
            <span className={s.name} translate="no">
              {profile.name}
            </span>{' '}
            <span className={s.role}>
              {profile.role}{' '}
              <span>
                in {profile.city}, {profile.country}
              </span>
            </span>
          </h1>
          <p className={s.pitch}>{profile.pitch}</p>
          <div className={s.actions}>
            <Link className="btn" href="/projects">
              See my work
            </Link>
            {whatsappLink ? (
              <a className="btn btn-pale" href={whatsappLink}>
                WhatsApp me
              </a>
            ) : (
              <Link className="btn btn-pale" href="/contact">
                Contact me
              </Link>
            )}
            {profile.cv && (
              <a className="btn btn-pale" href={profile.cv} download>
                Download CV
              </a>
            )}
          </div>
        </div>

        <div className={s.frame}>
          <div className={s.loom} data-loom>
            <Cloth check="shirt" intro />
            {/* Decoration: every one of these projects is linked further down the page. */}
            <div className={s.passes} aria-hidden="true">
              {passes.map(({ project: p, row }) => (
                <div
                  key={p.slug}
                  className={`${s.band} ${p.check.plain ? s.plain : ''}`}
                  style={{ ...clothStyle(p.check), ...row }}
                  data-band
                />
              ))}
              {passes.map(({ project: p, row }) => (
                <div key={p.slug} className={s.screen} style={row} data-screen>
                  <Shot picture={p.shot} alt="" sizes="(min-width: 760px) 26vw, 56vw" />
                  <span>{p.name}</span>
                </div>
              ))}
            </div>
          </div>
          <div className={s.person}>
            <Safi sizes="(min-width: 760px) 44vw, 96vw" first />
          </div>
        </div>
      </div>
    </section>
  )
}
