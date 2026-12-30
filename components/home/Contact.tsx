import Cloth from '@/components/Cloth'
import ContactForm from '@/components/ContactForm'
import { profile, whatsappLink } from '@/lib/profile'
import s from './Contact.module.css'

/** The shirt from the first screen comes back as the frame of a sheet to write on. */
export default function Contact() {
  return (
    <section className={`wrap ${s.section}`} id="contact" aria-labelledby="contact-title">
      <div>
        <h2 id="contact-title" className="title">
          Let’s talk about your project
        </h2>
        <p className={s.lead}>Have an idea? Write to me and let’s make it happen together.</p>
        <p className={s.mail}>
          <a href={`mailto:${profile.email}`} className="link tap">
            {profile.email}
          </a>
        </p>
        {whatsappLink && (
          <p>
            <a href={whatsappLink} className="link tap">
              WhatsApp +{profile.whatsapp}
            </a>
          </p>
        )}
        <p>
          {profile.address} {profile.postalCode}
        </p>
        <p className={s.social}>
          {profile.social.map((x) => (
            <a key={x.href} href={x.href} className="link tap" rel="me noopener">
              {x.label}
            </a>
          ))}
        </p>
      </div>
      <div className={s.mat} data-weave>
        <Cloth check="shirt" />
        <div className={s.sheet}>
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
