import Link from 'next/link'
import Shot from '@/components/Shot'
import { portrait, profile } from '@/lib/profile'
import s from './About.module.css'

export default function About() {
  return (
    <section className={s.about} id="about" aria-labelledby="about-title">
      <div className={s.photo}>
        <Shot
          picture={portrait}
          alt="Sayed Safi in a maroon panjabi, sitting on a sofa in front of a peach curtain"
          sizes="(min-width: 860px) 46vw, 100vw"
        />
      </div>

      <div className={s.text}>
        <h2 id="about-title" className="heading">
          About me
        </h2>
        <p className={s.lead}>
          I’m a MERN stack developer from Bangladesh, currently working at Asad Snapper on Musafir Store, an{' '}
          <span className={s.whole}>e-commerce</span> platform.
        </p>
        <p>
          I’m studying Computer Science and Engineering at Metropolitan University in Sylhet. I specialise in modern web
          applications, online stores and responsive websites, built with Next.js, React, Node.js, MedusaJS, MongoDB and
          WordPress, and I take them from the first idea to deployment. I speak {profile.languages.join(' and ')}.
        </p>
        <p className={s.numbers}>
          <b>5+ years</b> of experience, <b>50+ projects</b> and <b>30+ happy clients</b> so far. On GitHub:{' '}
          <b>57 repositories</b> and <b>26 stars</b>.
        </p>
        <p>
          <Link href="/about" className="link tap">
            More about me
          </Link>
        </p>
      </div>
    </section>
  )
}
