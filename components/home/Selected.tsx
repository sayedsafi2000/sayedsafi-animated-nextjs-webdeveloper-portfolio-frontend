import Link from 'next/link'
import type { CSSProperties } from 'react'
import Shot from '@/components/Shot'
import type { Project } from '@/lib/content'
import { projectHref } from '@/lib/links'
import s from './Selected.module.css'

/** Only facts from each project's own description. */
const words: Record<string, { what: string; did: string[]; stack: string }> = {
  'musafir-store': {
    what: 'An online store for a wholesale shop in South Africa.',
    did: ['Real-time inventory management', 'Prices in more than one currency', 'MedusaJS commerce with a Next.js shop front'],
    stack: 'Next.js, React, Node.js, Express, MongoDB, Redis, MedusaJS, TypeScript',
  },
  'pristine-press': {
    what: 'A booking website for a laundry and dry cleaning company in Kuwait.',
    did: ['Everything in Arabic and English', 'Separate sections for businesses and for private customers', 'Service booking and a WhatsApp button for support'],
    stack: 'WordPress, Elementor Pro',
  },
  'meiselman-registry': {
    what: 'The digital archive of Jack Meiselman’s mid-century homes in Palm Springs, California.',
    did: ['A searchable directory of verified homes', 'Neighbourhood pages and a directory of restoration experts', 'A secure community portal for homeowners'],
    stack: 'WordPress, ACF Pro, Elementor Pro, WPForms, Rank Math',
  },
  'gym-pro': {
    what: 'Gym management software that keeps working without the internet.',
    did: ['Members, subscriptions, attendance and payments', 'A dashboard with roles for admins and staff', 'Data syncs when the connection comes back'],
    stack: 'React, Node.js, Express, MongoDB, Supabase, PostgreSQL, NextAuth',
  },
}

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
            const w = words[p.slug]
            return (
              <article
                key={p.slug}
                className={`${s.board} ${s[p.slug.replace(/-(\w)/g, (_, c) => c.toUpperCase())] ?? ''}`}
                style={{ '--bg': p.board, '--on': p.on } as CSSProperties}
                data-board
              >
                <div className={s.words}>
                  <h3 className="lettering">{p.name}</h3>
                  <p className={s.what}>{w?.what}</p>
                  <ul>
                    {w?.did.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                  <p className={s.stack}>Built with {w?.stack}.</p>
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
