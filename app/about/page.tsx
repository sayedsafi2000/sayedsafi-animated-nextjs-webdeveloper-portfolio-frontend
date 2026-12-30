import type { Metadata } from 'next'
import Link from 'next/link'
import Numbers from '@/components/about/Numbers'
import Cloth from '@/components/Cloth'
import Rows from '@/components/home/Rows'
import Skills from '@/components/home/Skills'
import JsonLd from '@/components/JsonLd'
import LoadMotion from '@/components/motion/LoadMotion'
import Shot from '@/components/Shot'
import Closing from '@/components/site/Closing'
import { getProjects } from '@/lib/content'
import { pageMeta } from '@/lib/meta'
import { portrait, profile } from '@/lib/profile'
import { breadcrumbs, profilePage } from '@/lib/schema'
import { shareImages } from '@/lib/share'
import s from './about.module.css'

export const revalidate = 3600

export const metadata: Metadata = pageMeta({
  title: 'About me, my experience and education',
  description:
    'Sayed MD Safiuddin Safi is a full-stack web developer from Sylhet, Bangladesh: work, education, skills and contact details.',
  path: '/about',
  image: shareImages.about,
  type: 'profile',
})

export default async function AboutPage() {
  const projects = await getProjects()

  return (
    <>
      <main id="main">
        <div className={`wrap ${s.top}`}>
          <div className={s.words}>
            <h1 className="title">About me</h1>
            <p className={s.lead}>
              I’m {profile.fullName}, a <span className={s.whole}>full-stack</span> web developer from {profile.city},{' '}
              {profile.country}.
            </p>
            <p>
              I work at Asad Snapper on Musafir Store, an <span className={s.whole}>e-commerce</span> platform, and I study
              Computer Science and Engineering at Metropolitan University in Sylhet.
            </p>
            <p>
              I specialise in modern web applications, online stores and responsive websites, built with Next.js, React,
              Node.js, MedusaJS, MongoDB and WordPress. I take a project from the first idea to deployment.
            </p>
            <div className={s.actions}>
              <Link href="/projects" className="btn">
                See my work
              </Link>
              {profile.cv && (
                <a href={profile.cv} className="btn btn-pale" download>
                  Download CV
                </a>
              )}
            </div>
          </div>
          <div className={s.photo}>
            <div className={s.kurta}>
              <Cloth check="kurta" intro />
            </div>
            <Shot
              picture={portrait}
              alt="Sayed Safi in a dark red kurta, sitting on a sofa in front of a peach curtain"
              sizes="(min-width: 1000px) 32rem, (min-width: 760px) 37vw, 88vw"
              eager
              priority="high"
            />
          </div>
        </div>

        <div className={`wrap ${s.numbers}`}>
          <Numbers />
        </div>

        <Rows />
        <Skills projects={projects} />

        <section className={`wrap ${s.details}`} aria-labelledby="details-title">
          <h2 id="details-title" className="heading">
            Details
          </h2>
          <dl>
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
                <a href={`mailto:${profile.email}`} className="link tap">
                  {profile.email}
                </a>
              </dd>
            </div>
            <div>
              <dt>Find me on</dt>
              <dd className={s.social}>
                {profile.social.map((x) => (
                  <a key={x.href} href={x.href} rel="me noopener" className="link tap">
                    {x.label}
                  </a>
                ))}
              </dd>
            </div>
          </dl>
        </section>

        <div className={s.end}>
          <Closing title="Want to work with me?" />
        </div>
      </main>
      <LoadMotion scene="page" />
      <JsonLd data={profilePage} />
      <JsonLd data={breadcrumbs([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }])} />
    </>
  )
}
