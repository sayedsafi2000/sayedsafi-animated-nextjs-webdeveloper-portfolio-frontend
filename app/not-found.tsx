import type { Metadata } from 'next'
import Link from 'next/link'
import { selectedSlugs } from '@/data/projects'
import { getProjects } from '@/lib/content'
import { projectHref } from '@/lib/links'
import s from './not-found.module.css'

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } }

const pages = [
  { name: 'About me', href: '/about' },
  { name: 'All projects', href: '/projects' },
  { name: 'Services', href: '/services' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
]

export default async function NotFound() {
  const all = await getProjects()
  const projects = selectedSlugs.flatMap((slug) => all.find((p) => p.slug === slug) ?? [])
  return (
    <main id="main" className={s.page}>
      <h1 className="lettering">This page is not here</h1>
      <p>The address may have changed, or it has a typing mistake. Here is what you can open instead.</p>
      <ul className={`${s.pages} lettering`}>
        {pages.map((x) => (
          <li key={x.href}>
            <Link href={x.href}>{x.name}</Link>
          </li>
        ))}
      </ul>
      <p className={s.projects}>
        Or go straight to a project:{' '}
        {projects.map((p, i) => (
          <span key={p.slug}>
            <Link href={projectHref(p)} className="link">
              {p.name}
            </Link>
            {i < projects.length - 2 ? ', ' : i === projects.length - 2 ? ' or ' : '.'}
          </span>
        ))}
      </p>
    </main>
  )
}
