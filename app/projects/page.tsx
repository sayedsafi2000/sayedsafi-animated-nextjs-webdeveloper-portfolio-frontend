import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import LoadMotion from '@/components/motion/LoadMotion'
import Quilt from '@/components/projects/Quilt'
import Closing from '@/components/site/Closing'
import { getProjects } from '@/lib/content'
import { projectHref } from '@/lib/links'
import { pageMeta } from '@/lib/meta'
import { breadcrumbs, projectList } from '@/lib/schema'
import { shareImages } from '@/lib/share'
import s from './projects.module.css'

export const revalidate = 3600

export const metadata: Metadata = pageMeta({
  title: 'Projects: online stores, websites and software',
  description:
    'Every project by Sayed Safi with screenshots: Musafir Store, Pristine Press, Meiselman Registry, Gym Pro and more, built with WordPress, Next.js, React and Node.js.',
  path: '/projects',
  image: shareImages.projects,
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
    check: p.check,
    shot: p.shot,
    phone: p.phone,
  }))

  return (
    <>
      <main id="main">
        <div className={`wrap ${s.intro}`}>
          <h1 className="display">Projects</h1>
          <p>
            Online stores, websites, learning platforms and software I have built. Each one lies on a cloth in the
            colours of its own design. Template builds are marked as demos.
          </p>
        </div>
        <Quilt items={items} />
        <div className={s.end}>
          <Closing title="Have a project in mind?" />
        </div>
      </main>
      <LoadMotion scene="page" />
      <JsonLd data={projectList(projects.map((p) => ({ name: p.name, path: projectHref(p) })))} />
      <JsonLd data={breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Projects', path: '/projects' }])} />
    </>
  )
}
