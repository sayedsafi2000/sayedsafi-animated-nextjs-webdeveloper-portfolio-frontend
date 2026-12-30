'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { profile, whatsappLink } from '@/lib/profile'
import Cloth from './Cloth'
import ThemeSwitch from './site/ThemeSwitch'
import s from './site/Header.module.css'

const nav = [
  { name: 'About', href: '/about' },
  { name: 'Projects', href: '/projects' },
  { name: 'Services', href: '/services' },
  { name: 'Blog', href: '/blog' },
]

export default function Header() {
  const pathname = usePathname()
  const menu = useRef<HTMLDialogElement>(null)
  const here = (href: string) => pathname === href || (href !== '/' && pathname.startsWith(`${href}/`))

  // Leaving the page, or widening the window past the phone layout, closes the menu.
  useEffect(() => {
    menu.current?.close()
  }, [pathname])

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 900px)')
    const close = () => wide.matches && menu.current?.close()
    wide.addEventListener('change', close)
    return () => wide.removeEventListener('change', close)
  }, [])

  const links = (items: typeof nav) =>
    items.map((item) => (
      <li key={item.href}>
        <Link href={item.href} aria-current={here(item.href) ? 'page' : undefined}>
          {item.name}
        </Link>
      </li>
    ))

  const brand = (
    <Link href="/" className={s.brand} translate="no">
      <Image src="/logo-mark-96.webp" alt="" width={36} height={36} className={s.mark} unoptimized />
      <span>{profile.name}</span>
    </Link>
  )

  return (
    <header className={`wrap ${s.header}`}>
      {brand}

      <nav className={s.nav} aria-label="Main">
        <ul>{links(nav)}</ul>
      </nav>

      <ThemeSwitch />
      <Link href="/contact" className={`btn ${s.contact}`} aria-current={here('/contact') ? 'page' : undefined}>
        Contact me
      </Link>
      <button
        type="button"
        className={`btn ${s.menuButton}`}
        onClick={() => menu.current?.showModal()}
        aria-haspopup="dialog"
      >
        Menu
      </button>

      <dialog ref={menu} className={s.menu} aria-label="Menu">
        <div className={s.sheet}>
          <div className={`wrap ${s.menuTop}`}>
            {brand}
            <button type="button" className={`btn ${s.menuButton}`} onClick={() => menu.current?.close()}>
              Close
            </button>
          </div>
          <nav aria-label="Phone menu">
            <ul className={s.rows}>
              {links([{ name: 'Home', href: '/' }, ...nav, { name: 'Contact', href: '/contact' }])}
            </ul>
          </nav>
          <div className={s.menuEnd}>
            <Cloth check="shirt" />
            <p className={s.direct}>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              {whatsappLink && <a href={whatsappLink}>WhatsApp</a>}
            </p>
          </div>
        </div>
      </dialog>
    </header>
  )
}
