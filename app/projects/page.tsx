import type { Metadata } from 'next'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import JsonLd from '@/components/JsonLd'
import LoadMotion from '@/components/motion/LoadMotion'
import Wall from '@/components/projects/Wall'
import Closing from '@/components/site/Closing'
import { getProjects } from '@/lib/content'
import { projectHref } from '@/lib/links'
import { pageMeta } from '@/lib/meta'
import { breadcrumbs, projectList } from '@/lib/schema'
import s from './projects.module.css'

export const revalidate = 3600

export const metadata: Metadata = pageMeta({
  title: 'Projects: online stores, websites and software',
  description:
    'Every project by Sayed Safi with screenshots: Musafir Store, Pristine Press, Meiselman Registry, Gym Pro and more, built with WordPress, Next.js, React and Node.js.',
  path: '/projects',
})

export default async function ProjectsPage() {
  const projects = await getProjects()
  const items = projects.map((p) => ({
    slug: p.slug,
    href: projectHref(p),
    name: p.name,
    what: p.study.what,
    demo: p.demo,
    kind: p.kind,
    wordpress: !p.isCustomCode,
    shot: p.shot,
    phone: p.phone,
  }))

  return (
    <>
      <Header />
      <main id="main">
        <div className={s.intro}>
          <h1 className="heading">Projects</h1>
          <p>
            Online stores, websites, learning platforms and software I have built. Template builds are marked as demos.
          </p>
        </div>
        <Wall items={items} />
        <Closing title="Have a project in mind?" />
      </main>
      <Footer />
      <LoadMotion scene="wall" />
      <JsonLd data={projectList(projects.map((p) => ({ name: p.name, path: projectHref(p) })))} />
      <JsonLd data={breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Projects', path: '/projects' }])} />
    </>
  )
}
