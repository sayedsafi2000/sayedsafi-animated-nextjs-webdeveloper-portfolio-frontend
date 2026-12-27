import type { Metadata } from 'next'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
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
import { mainSkills, moreSkills } from '@/lib/profile'

export const revalidate = 3600

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

export default async function Home() {
  const [projects, services, posts] = await Promise.all([getProjects(), getServices(), getPosts()])
  const selected = selectedSlugs.flatMap((slug) => projects.find((p) => p.slug === slug) ?? [])
  const boards = projects.map((p) => ({
    slug: p.slug,
    href: projectHref(p),
    name: p.name,
    picture: p.shot,
    tags: (p.tags ?? []).map((t) => t.toLowerCase().replace(/\.$/, '')).concat(p.isCustomCode ? [] : ['wordpress']),
  }))

  return (
    <>
      <Header />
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
      <Footer />
      <LoadMotion scene="home" />
    </>
  )
}
