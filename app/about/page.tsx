import type { Metadata } from 'next'
import Link from 'next/link'
import Numbers from '@/components/about/Numbers'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import Timeline from '@/components/home/Timeline'
import JsonLd from '@/components/JsonLd'
import LoadMotion from '@/components/motion/LoadMotion'
import Shot from '@/components/Shot'
import Closing from '@/components/site/Closing'
import { getProjects } from '@/lib/content'
import { pageMeta } from '@/lib/meta'
import { mainSkills, moreSkills, portrait, profile } from '@/lib/profile'
import { breadcrumbs, profilePage } from '@/lib/schema'
import { projectTags } from '@/lib/skills'
import s from './about.module.css'

export const revalidate = 3600

export const metadata: Metadata = pageMeta({
  title: 'About me, my experience and education',
  description:
    'Sayed MD Safiuddin Safi is a full-stack web developer from Sylhet, Bangladesh: work, education, skills and contact details.',
  path: '/about',
  type: 'profile',
})

export default async function AboutPage() {
  const projects = await getProjects()
  const used = (match: readonly string[]) => projects.filter((p) => projectTags(p).some((t) => match.includes(t))).length

  return (
    <>
      <Header />
      <main id="main">
        <div className={s.rail}>
          <div className={s.photo}>
            <Shot
              picture={portrait}
              alt="Sayed Safi in a maroon panjabi, sitting on a sofa in front of a peach curtain"
              sizes="(min-width: 860px) 40vw, 100vw"
              fill
              eager
              priority="high"
            />
          </div>
          <div className={s.board}>
            <h1 className="heading">About me</h1>
            <p className={s.lead}>
              I’m {profile.fullName}, a full-stack web developer from {profile.city}, {profile.country}.
            </p>
            <p>
              I work at Asad Snapper on Musafir Store, an <span className={s.whole}>e-commerce</span> platform, and I study
              Computer Science and Engineering at Metropolitan University in Sylhet.
            </p>
            <p>
              I specialise in modern web applications, online stores and responsive websites, built with Next.js, React,
              Node.js, MedusaJS, MongoDB and WordPress. I take a project from the first idea to deployment.
            </p>
            <p className={s.actions}>
              <Link href="/projects" className={`btn ${s.main}`}>
                See my work
              </Link>
              {profile.cv && (
                <a href={profile.cv} className="btn" download>
                  Download CV
                </a>
              )}
            </p>
          </div>
        </div>
        <p className={s.numbers}>
          <Numbers />
        </p>

        <Timeline />

        <div className={s.pair}>
          <section aria-labelledby="skills-title">
            <h2 id="skills-title" className="heading">
              Skills
            </h2>
            <ul className={`${s.skills} lettering`}>
              {mainSkills.map((skill) => (
                <li key={skill.name}>
                  {skill.name}
                  <span>
                    {used(skill.match)} <span className="sr-only">of {projects.length} projects</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className={s.note}>The numbers show in how many of my {projects.length} projects here I used it.</p>
            <p>
              I also work with {moreSkills.slice(0, -1).join(', ')} and {moreSkills[moreSkills.length - 1]}.
            </p>
          </section>

          <section aria-labelledby="details-title">
            <h2 id="details-title" className="heading">
              Details
            </h2>
            <dl className={s.details}>
              <div>
                <dt>Full name</dt>
                <dd>{profile.fullName}</dd>
              </div>
              <div>
                <dt>Address</dt>
                <dd>
                  {profile.address} {profile.postalCode}
                </dd>
              </div>
              <div>
                <dt>Languages</dt>
                <dd>{profile.languages.join(' and ')}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${profile.email}`} className="tap">
                    {profile.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Find me on</dt>
                <dd className={s.social}>
                  {profile.social.map((x) => (
                    <a key={x.href} href={x.href} rel="me noopener" className="tap">
                      {x.label}
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
          </section>
        </div>

        <Closing title="Want to work with me?" />
      </main>
      <Footer />
      <LoadMotion scene="about" />
      <JsonLd data={profilePage} />
      <JsonLd data={breadcrumbs([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }])} />
    </>
  )
}
