import type { Metadata } from 'next'
import About from '@/components/home/About'
import Contact from '@/components/home/Contact'
import Hero from '@/components/home/Hero'
import Posts from '@/components/home/Posts'
import Selected from '@/components/home/Selected'
import Services from '@/components/home/Services'
import Skills from '@/components/home/Skills'
import Timeline from '@/components/home/Timeline'
import LoadMotion from '@/components/motion/LoadMotion'
import { selectedSlugs } from '@/data/projects'
import { getPosts, getProjects, getServices } from '@/lib/content'
import { projectHref } from '@/lib/links'
import { home } from '@/lib/meta'
import { mainSkills, moreSkills, profile } from '@/lib/profile'
import { shareImages } from '@/lib/share'
import { projectTags } from '@/lib/skills'

export const revalidate = 3600

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: { ...home, url: '/', siteName: profile.name, locale: 'en_US', type: 'website', images: [shareImages.home] },
}

export default async function Home() {
  const [projects, services, posts] = await Promise.all([getProjects(), getServices(), getPosts()])
  const selected = selectedSlugs.flatMap((slug) => projects.find((p) => p.slug === slug) ?? [])
  const boards = projects.map((p) => ({
    slug: p.slug,
    href: projectHref(p),
    name: p.name,
    picture: p.shot,
    tags: projectTags(p),
  }))

  return (
    <>
      <main id="main">
        <Hero projects={projects} />
        <About />
        <Timeline />
        <Skills skills={mainSkills} boards={boards} more={moreSkills} />
        <Selected projects={selected} total={projects.length} />
        <Services projects={projects} services={services} />
        <Posts posts={posts.slice(0, 3)} />
        <Contact />
      </main>
      <LoadMotion scene="home" />
    </>
  )
}
