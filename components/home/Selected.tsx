import Link from 'next/link'
import type { CSSProperties } from 'react'
import Shot from '@/components/Shot'
import type { Project } from '@/lib/content'
import { projectHref } from '@/lib/links'
import s from './Selected.module.css'

export default function Selected({ projects, total }: { projects: Project[]; total: number }) {
  return (
    <section className={s.section} id="projects" aria-labelledby="projects-title">
      <div className={s.head}>
        <h2 id="projects-title" className="heading">
          Selected projects
        </h2>
        <Link href="/projects" className="link tap">
          All {total} projects
        </Link>
      </div>

      <div className={s.scene} data-scene style={{ '--boards': projects.length } as CSSProperties}>
        <div className={s.stage}>
          {projects.map((p) => {
            const { what, did, has, stack } = p.study
            return (
              <article
                key={p.slug}
                className={`${s.board} ${s[p.slug.replace(/-(\w)/g, (_, c) => c.toUpperCase())] ?? ''}`}
                style={{ '--bg': p.board, '--on': p.on } as CSSProperties}
                data-board
              >
                <div className={s.words}>
                  <h3 className="lettering" translate="no">
                    {p.name}
                  </h3>
                  <p className={s.what}>{what}</p>
                  <ul>
                    {(has.length ? has : did).slice(0, 3).map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  <p className={s.stack}>Built with {stack.join(', ')}.</p>
                  <p className={s.links}>
                    <Link href={projectHref(p)} className="btn">
                      Read about {p.name}
                    </Link>
                    {p.link && (
                      <a href={p.link} className="tap" rel="noopener">
                        Visit the website
                      </a>
                    )}
                  </p>
                </div>
                <div className={s.shots}>
                  <div className={s.shot} data-shot>
                    <Shot
                      picture={p.shot}
                      alt={`The ${p.name} home screen`}
                      sizes={p.shot.width < 600 ? '422px' : '(min-width: 1024px) 66vw, 92vw'}
                    />
                  </div>
                  {p.phone && (
                    <div className={s.phone}>
                      <Shot picture={p.phone} alt={`${p.name} on a phone`} sizes="(min-width: 1024px) 17vw, 30vw" />
                    </div>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
