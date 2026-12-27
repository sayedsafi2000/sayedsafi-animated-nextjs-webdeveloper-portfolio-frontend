import Link from 'next/link'
import Shot from '@/components/Shot'
import type { Project } from '@/lib/content'
import { profile, whatsappLink } from '@/lib/profile'
import s from './Hero.module.css'

/** What hangs on the rail after the name board. Narrow boards are phone screens. */
const onTheRail: { slug: string; view: 'wide' | 'phone' }[] = [
  { slug: 'musafir-store', view: 'wide' },
  { slug: 'sreemangal-tea-leaf', view: 'phone' },
  { slug: 'meiselman-registry', view: 'wide' },
  { slug: 'pristine-press', view: 'phone' },
  { slug: 'cbecbd', view: 'wide' },
]

const photoSizes = '(min-width: 1024px) 46vw, (min-width: 524px) 544px, 104vw'

export default function Hero({ projects }: { projects: Project[] }) {
  const boards = onTheRail.flatMap(({ slug, view }) => {
    const project = projects.find((p) => p.slug === slug)
    const picture = view === 'phone' ? project?.phone : project?.shot
    return project && picture ? [{ project, picture, view }] : []
  })

  return (
    <section className={s.hero} id="hero" aria-labelledby="hero-name">
      <div className={s.stage}>
        <div className={s.rail} data-rail>
          <div className={s.nameBoard}>
            <h1 id="hero-name">
              <span className={`${s.name} lettering`}>{profile.name}</span>{' '}
              <span className={s.role}>{profile.role}</span>
            </h1>
            <p className={s.place}>
              {profile.city}, {profile.country}
            </p>
            <p className={s.pitch}>{profile.pitch}</p>
            <div className={s.actions}>
              {whatsappLink ? (
                <a className={`btn ${s.main}`} href={whatsappLink}>
                  WhatsApp me
                </a>
              ) : (
                <Link className={`btn ${s.main}`} href="/contact">
                  Contact me
                </Link>
              )}
              <Link className={`btn ${s.second}`} href="/projects">
                See my work
              </Link>
              {profile.cv && (
                <a className={`btn ${s.second}`} href={profile.cv} download>
                  Download CV
                </a>
              )}
            </div>
          </div>

          {/* Decoration: every one of these projects is linked further down the page. */}
          <div className={s.boards} data-boards aria-hidden="true">
            {boards.map(({ project, picture, view }, i) => (
              <figure key={project.slug} className={`${s.board} ${view === 'phone' ? s.phone : ''}`}>
                <div className={s.screen}>
                  <Shot
                    picture={picture}
                    alt=""
                    fill
                    sizes={view === 'phone' ? '22vw' : '(min-width: 1024px) 71vw, 75vw'}
                    eager={i < 2}
                    priority="low"
                  />
                </div>
                <figcaption>{project.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className={s.person}>
          {/* Encoded by hand: the image optimiser makes this cutout five times heavier. */}
          <picture>
            <source
              type="image/avif"
              srcSet={[420, 640, 860, 1200, 1600].map((w) => `/photo/safi-podium-${w}.avif ${w}w`).join(', ')}
              sizes={photoSizes}
            />
            <img
              src="/photo/safi-podium-860.webp"
              srcSet="/photo/safi-podium-860.webp 860w, /photo/safi-podium-1600.webp 1600w"
              sizes={photoSizes}
              alt="Sayed Safi in a checked shirt, smiling behind a laptop on a wooden podium"
              width={1600}
              height={1846}
              fetchPriority="high"
              decoding="async"
            />
          </picture>
        </div>
      </div>
    </section>
  )
}
