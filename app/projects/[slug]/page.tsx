import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import type { CSSProperties } from 'react'
import JsonLd from '@/components/JsonLd'
import LoadMotion from '@/components/motion/LoadMotion'
import Shot from '@/components/Shot'
import Closing from '@/components/site/Closing'
import { kinds } from '@/data/kinds'
import { getPosts, getProjects, type Project } from '@/lib/content'
import { projectHref } from '@/lib/links'
import { pageMeta } from '@/lib/meta'
import { breadcrumbs, projectWork } from '@/lib/schema'
import { projectShare } from '@/lib/share'
import s from './project.module.css'

export const revalidate = 3600

type Props = { params: { slug: string } }

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }))
}

/** The project for this address. Old addresses carried the database id and move on for good. */
async function find(slug: string) {
  const projects = await getProjects()
  const at = projects.findIndex((p) => p.slug === slug)
  if (at < 0) {
    const old = projects.find((p) => p._id === slug)
    if (old) permanentRedirect(projectHref(old))
    notFound()
  }
  return { p: projects[at], next: projects[(at + 1) % projects.length] }
}

const typeOf = (p: Project) => (p.demo ? `Demo ${kinds[p.kind].one.toLowerCase()}` : kinds[p.kind].one)

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { p } = await find(params.slug)
  const type = typeOf(p).toLowerCase()
  return pageMeta({
    title: `${p.name}: ${type}`,
    description: `${p.study.what} Built by Sayed Safi with ${p.study.stack.slice(0, 4).join(', ')}.`,
    path: projectHref(p),
    image: projectShare(p, type),
  })
}

/** Splits a long name over two lines and returns the longest one, so the name can fill the board. */
function nameLines(name: string) {
  const words = name.split(' ')
  if (name.length <= 14 || words.length === 1) return { lines: 1, chars: name.length }
  const splits = words.slice(1).map((_, i) => {
    const first = words.slice(0, i + 1).join(' ').length
    return Math.max(first, name.length - first - 1)
  })
  return { lines: 2, chars: Math.min(...splits) }
}

export default async function ProjectPage({ params }: Props) {
  const { p, next } = await find(params.slug)
  const { what, story, did, has, stack, more, post } = p.study
  const { lines, chars } = nameLines(p.name)
  const small = p.shot.width < 600
  const blogPost = post && (await getPosts()).some((x) => x.slug === post.slug) ? post : null

  return (
    <>
      <main id="main">
        <article>
          <header
            className={`${s.board} ${small ? s.small : ''}`}
            style={{ '--bg': p.board, '--on': p.on, '--chars': chars } as CSSProperties}
          >
            <Link href="/projects" className={`tap ${s.back}`}>
              All projects
            </Link>
            <h1 className={`lettering ${lines === 2 ? s.two : ''}`} translate="no">
              {p.name}
            </h1>
            <div className={s.words}>
              <p className={s.what}>{what}</p>
              {(p.link || p.github) && (
                <p className={s.links}>
                  {p.link && (
                    <a href={p.link} className="btn" rel="noopener">
                      {p.demo ? 'Open the demo' : 'Visit the website'}
                    </a>
                  )}
                  {p.github && (
                    <a href={p.github} className="tap" rel="noopener">
                      See the code
                    </a>
                  )}
                </p>
              )}
              {p.demo && (
                <p className={s.demo}>
                  <b>Demo.</b> Not a client project. The numbers and reviews in it are examples.
                </p>
              )}
            </div>
            <div className={s.shots}>
              <div className={s.shot}>
                <Shot
                  picture={p.shot}
                  alt={`The ${p.name} home screen on a computer`}
                  sizes={small ? '422px' : '(min-width: 1024px) 66vw, 96vw'}
                  eager
                  priority="high"
                />
              </div>
              {p.phone && (
                <div className={s.phone} data-phone>
                  <Shot
                    picture={p.phone}
                    alt={`${p.name} on a phone`}
                    sizes="(min-width: 1024px) 17vw, 28vw"
                    eager
                  />
                </div>
              )}
            </div>
          </header>

          <div className={s.body}>
            <div className={s.story}>
              {story.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <dl>
                <div>
                  <dt>Type</dt>
                  <dd>{typeOf(p)}</dd>
                </div>
                {stack.length > 0 && (
                  <div>
                    <dt>Built with</dt>
                    <dd>
                      {p.isCustomCode && 'Custom code with '}
                      {stack.join(', ')}
                    </dd>
                  </div>
                )}
              </dl>
              {blogPost && (
                <Link href={`/blog/${blogPost.slug}`} className="link tap">
                  {blogPost.label}
                </Link>
              )}
            </div>

            <div className={s.lists}>
              {[
                { title: 'What I did', lines: did },
                { title: 'What it has', lines: has },
                ...(more ?? []),
              ].map(
                (list) =>
                  list.lines.length > 0 && (
                    <section key={list.title}>
                      <h2>{list.title}</h2>
                      <ul>
                        {list.lines.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </section>
                  ),
              )}
            </div>
          </div>
        </article>

        <Link
          href={projectHref(next)}
          className={s.next}
          style={{ '--bg': next.board, '--on': next.on } as CSSProperties}
        >
          <span className={s.nextWords}>
            Next project
            <b className="lettering">{next.name}</b>
          </span>
          <span className={s.nextShot} data-slide={12}>
            <Shot picture={next.shot} alt="" fill sizes="(min-width: 1024px) 46vw, 50vw" />
          </span>
        </Link>

        <Closing />
      </main>
      <LoadMotion scene="project" />
      <JsonLd data={projectWork({ name: p.name, what, path: projectHref(p), image: p.shot.src, link: p.link })} />
      <JsonLd
        data={breadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'Projects', path: '/projects' },
          { name: p.name, path: projectHref(p) },
        ])}
      />
    </>
  )
}
