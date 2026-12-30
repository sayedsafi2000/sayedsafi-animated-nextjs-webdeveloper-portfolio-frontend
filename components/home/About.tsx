import Link from 'next/link'
import Numbers from '@/components/about/Numbers'
import Cloth from '@/components/Cloth'
import Shot from '@/components/Shot'
import { portrait, profile } from '@/lib/profile'
import s from './About.module.css'

export default function About() {
  return (
    <section className={`wrap ${s.about}`} id="about" aria-labelledby="about-title">
      <div className={s.words}>
        <h2 id="about-title" className="heading">
          About me
        </h2>
        <p className={s.lead}>
          I’m a MERN stack developer from Bangladesh, currently working at Asad Snapper on Musafir Store, an{' '}
          <span className={s.whole}>e-commerce</span> platform.
        </p>
        <p className={s.more}>
          I’m studying Computer Science and Engineering at Metropolitan University in Sylhet. I specialise in modern web
          applications, online stores and responsive websites, built with Next.js, React, Node.js, MedusaJS, MongoDB and
          WordPress, and I take them from the first idea to deployment. I speak {profile.languages.join(' and ')}.
        </p>
        <Numbers />
        <Link href="/about" className={`link tap ${s.link}`}>
          More about me
        </Link>
      </div>

      <div className={s.photo} data-weave>
        <div className={s.kurta}>
          <Cloth check="kurta" />
        </div>
        <Shot
          picture={portrait}
          alt="Sayed Safi in a dark red kurta, sitting on a sofa in front of a peach curtain"
          sizes="(min-width: 1000px) 28rem, (min-width: 760px) 32vw, 88vw"
        />
      </div>
    </section>
  )
}
