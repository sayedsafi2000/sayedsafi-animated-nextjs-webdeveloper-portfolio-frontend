import Link from 'next/link'
import type { CSSProperties } from 'react'
import Cloth from '@/components/Cloth'
import Screens from '@/components/projects/Screens'
import type { Project } from '@/lib/content'
import { projectHref } from '@/lib/links'
import s from './Selected.module.css'

/** Each project lies on its own check. On computers all share one frame, and the next check is woven over the last one while the page scrolls. */
export default function Selected({ projects, total }: { projects: Project[]; total: number }) {
  return (
    <section id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title" className={`wrap heading ${s.heading}`}>
        Selected projects
      </h2>

      <div className={s.scene} data-scene style={{ '--projects': projects.length } as CSSProperties}>
        <div className={s.stage}>
          {projects.map((p) => {
            const { what, did, has, stack } = p.study
            return (
              <article key={p.slug} className={s.project} data-project>
                <div className={`wrap ${s.inner}`}>
                  <div className={s.words} data-words>
                    <h3 translate="no">{p.name}</h3>
                    <p className={s.what}>{what}</p>
                    <ul>
                      {(has.length ? has : did).slice(0, 3).map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                    <p className={s.stack}>Built with {stack.join(', ')}.</p>
                    <p className={s.links}>
                      <Link href={projectHref(p)} className="link tap">
                        Read about {p.name}
                      </Link>
                      {p.link && (
                        <a href={p.link} className="link tap" rel="noopener">
                          Visit the website
                        </a>
                      )}
                    </p>
                  </div>
                  <div className={s.mat} data-mat>
                    <Cloth check={p.check} ribbons />
                    <div className={s.screens} data-screens>
                      <Screens project={p} sizes="(min-width: 1000px) 40rem, 80vw" />
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      <p className={`wrap ${s.all}`}>
        <Link href="/projects" className="btn">
          All {total} projects
        </Link>
      </p>
    </section>
  )
}
