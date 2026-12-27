import Link from 'next/link'
import Safi from '@/components/Safi'
import { profile, whatsappLink } from '@/lib/profile'
import s from './Closing.module.css'

type Props = { title?: string; text?: string }

/** The last board of a page: Safi at the podium and one clear next step. */
export default function Closing({
  title = 'Need something like this?',
  text = 'Write a few lines about your project and I’ll answer by email.',
}: Props) {
  return (
    <section className={s.closing} aria-labelledby="closing-title">
      <div className={s.board}>
        <h2 id="closing-title" className="lettering">
          {title}
        </h2>
        <p>{text}</p>
        <p className={s.actions}>
          {whatsappLink && (
            <a className={`btn ${s.main}`} href={whatsappLink}>
              WhatsApp me
            </a>
          )}
          <Link className={`btn ${whatsappLink ? '' : s.main}`} href="/contact">
            Contact me
          </Link>
          <a className={`tap ${s.mail}`} href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </p>
      </div>
      <div className={s.person}>
        <Safi sizes="(min-width: 860px) 30vw, 72vw" alt="" />
      </div>
    </section>
  )
}
