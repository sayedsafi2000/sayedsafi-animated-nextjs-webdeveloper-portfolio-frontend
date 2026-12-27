import ContactForm from '@/components/ContactForm'
import { profile, whatsappLink } from '@/lib/profile'
import s from './Contact.module.css'

/** The blue board from the hero comes back, now with room for the visitor to write on it. */
export default function Contact({ headingLevel = 2 }: { headingLevel?: 1 | 2 }) {
  const H = `h${headingLevel}` as 'h1' | 'h2'
  return (
    <section className={s.section} id="contact" aria-labelledby="contact-title">
      <div className={s.board}>
        <div className={s.left}>
          <H id="contact-title" className={`${s.title} lettering`}>
            Let’s talk about your project
          </H>
          <p className={s.lead}>Have an idea? Write to me and let’s make it happen together.</p>
          <dl className={s.direct}>
            {whatsappLink && (
              <div>
                <dt>WhatsApp</dt>
                <dd>
                  <a href={whatsappLink}>+{profile.whatsapp}</a>
                </dd>
              </div>
            )}
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </dd>
            </div>
            <div>
              <dt>Address</dt>
              <dd>
                {profile.address} {profile.postalCode}
              </dd>
            </div>
            <div>
              <dt>Find me on</dt>
              <dd className={s.social}>
                {profile.social.map((x) => (
                  <a key={x.href} href={x.href} rel="me noopener">
                    {x.label}
                  </a>
                ))}
              </dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </div>
    </section>
  )
}
