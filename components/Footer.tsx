import Link from 'next/link'
import { mainServices, profile, whatsappLink } from '@/lib/profile'
import s from './site/Footer.module.css'

const pages = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Projects', href: '/projects' },
  { name: 'Services', href: '/services' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
]

export default function Footer() {
  return (
    <footer className={s.footer}>
      <div className={s.inner}>
        <div className={s.who}>
          <p className={`${s.name} lettering`} translate="no">
            {profile.name}
          </p>
          <p>
            {profile.role} in {profile.city}, {profile.country}.
          </p>
          <p>
            <a className="tap" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            {whatsappLink && (
              <a className="tap" href={whatsappLink}>
                WhatsApp
              </a>
            )}
          </p>
        </div>

        <nav aria-label="Pages">
          <h2>Pages</h2>
          <ul>
            {pages.map((p) => (
              <li key={p.href}>
                <Link href={p.href}>{p.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services">
          <h2>Services</h2>
          <ul>
            {mainServices.map((p) => (
              <li key={p.id}>
                <Link href={`/services#${p.id}`}>{p.name}</Link>
              </li>
            ))}
            <li>
              <Link href="/services#more">SEO, design, writing and marketing</Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Elsewhere">
          <h2>Elsewhere</h2>
          <ul>
            {profile.social.map((p) => (
              <li key={p.href}>
                <a href={p.href} rel="me noopener">
                  {p.label}
                </a>
              </li>
            ))}
            <li>
              <a href="/feed.xml">RSS feed</a>
            </li>
          </ul>
        </nav>
      </div>
      <p className={s.legal}>
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </p>
    </footer>
  )
}
