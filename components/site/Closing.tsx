import Link from 'next/link'
import Cloth from '@/components/Cloth'
import Safi from '@/components/Safi'
import { profile, whatsappLink } from '@/lib/profile'
import s from './Closing.module.css'

type Props = { title?: string; text?: string }

/** The end of a page: the first screen of the site comes back in small, with one clear next step. */
export default function Closing({
  title = 'Need something like this?',
  text = 'Write a few lines about your project and I’ll answer by email.',
}: Props) {
  return (
    <section className={s.closing} aria-labelledby="closing-title">
      <div className={s.words}>
        <h2 id="closing-title" className="heading">
          {title}
        </h2>
        <p>{text}</p>
        <p className={s.actions}>
          {whatsappLink && (
            <a className="btn" href={whatsappLink}>
              WhatsApp me
            </a>
          )}
          <Link className={whatsappLink ? 'btn btn-pale' : 'btn'} href="/contact">
            Contact me
          </Link>
          <a className="link tap" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </p>
      </div>
      <div className={s.cloth} data-weave>
        <Cloth check="shirt" />
      </div>
      <div className={s.person}>
        <Safi sizes="(min-width: 760px) 40vw, 101vw" alt="" />
      </div>
    </section>
  )
}
