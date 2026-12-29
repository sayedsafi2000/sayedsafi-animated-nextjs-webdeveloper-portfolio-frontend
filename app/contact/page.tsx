import type { Metadata } from 'next'
import Cloth from '@/components/Cloth'
import ContactForm from '@/components/ContactForm'
import JsonLd from '@/components/JsonLd'
import Safi from '@/components/Safi'
import { pageMeta } from '@/lib/meta'
import { profile, whatsappLink } from '@/lib/profile'
import { breadcrumbs, contactPage } from '@/lib/schema'
import { shareImages } from '@/lib/share'
import s from './contact.module.css'

export const metadata: Metadata = pageMeta({
  title: 'Contact me about your project',
  description:
    'Write to Sayed Safi about an online store, a website or custom software. Contact form, email, address in Sylhet, Bangladesh, and social profiles.',
  path: '/contact',
  image: shareImages.contact,
})

export default function ContactPage() {
  return (
    <main id="main">
      <div className={s.talk}>
        <Cloth check="shirt" intro />
        <div className={s.sheet}>
          <h1 className="display">Let’s talk about your project</h1>
          <p className={s.lead}>Have an idea? Write to me and let’s make it happen together.</p>
          <ContactForm />
        </div>
        <div className={s.person}>
          <Safi first sizes="(min-width: 1000px) 47vw, 96vw" />
        </div>
      </div>

      <section className={`wrap ${s.direct}`} aria-labelledby="direct-title">
        <h2 id="direct-title">{whatsappLink ? 'Or reach me directly' : 'Or send an email'}</h2>
        <a href={`mailto:${profile.email}`} className={s.mail}>
          {profile.email.split('@')[0]}
          <wbr />@{profile.email.split('@')[1]}
        </a>
        <dl>
          {whatsappLink && (
            <div>
              <dt>WhatsApp</dt>
              <dd>
                <a href={whatsappLink} className="link tap">
                  +{profile.whatsapp}
                </a>
              </dd>
            </div>
          )}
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
      <JsonLd data={contactPage} />
      <JsonLd data={breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }])} />
    </main>
  )
}
