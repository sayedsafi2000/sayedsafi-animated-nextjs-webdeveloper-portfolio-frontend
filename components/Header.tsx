'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { profile, whatsappLink } from '@/lib/profile'
import ThemeSwitch from './site/ThemeSwitch'
import s from './site/Header.module.css'

const nav = [
  { name: 'About', href: '/about' },
  { name: 'Projects', href: '/projects' },
  { name: 'Services', href: '/services' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
]

type HeaderProps = { forceSolid?: boolean; size?: 'default' | 'compact' }

export default function Header(_: HeaderProps) {
  const pathname = usePathname()
  const menu = useRef<HTMLDialogElement>(null)
  const here = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  // Leaving the page, or widening the window past the phone layout, closes the menu.
  useEffect(() => {
    menu.current?.close()
  }, [pathname])

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 860px)')
    const close = () => wide.matches && menu.current?.close()
    wide.addEventListener('change', close)
    return () => wide.removeEventListener('change', close)
  }, [])

  const links = nav.map((item) => (
    <li key={item.href}>
      <Link href={item.href} aria-current={here(item.href) ? 'page' : undefined}>
        {item.name}
      </Link>
    </li>
  ))

  return (
    <header className={s.header}>
      <Link href="/" className={s.brand}>
        <Image src="/logo-mark-96.webp" alt="" width={40} height={40} className={s.mark} unoptimized />
        <span>{profile.name}</span>
      </Link>

      <nav className={s.nav} aria-label="Main">
        <ul>{links}</ul>
      </nav>

      <div className={s.tools}>
        <ThemeSwitch />
        <button type="button" className={s.menuButton} onClick={() => menu.current?.showModal()} aria-haspopup="dialog">
          Menu
        </button>
      </div>

      <dialog
        ref={menu}
        className={s.menu}
        aria-label="Menu"
        onClick={(e) => e.target === e.currentTarget && menu.current?.close()}
      >
        <div className={s.menuBoard}>
          <div className={s.menuTop}>
            <Link href="/" className={s.menuHome} aria-current={pathname === '/' ? 'page' : undefined}>
              Home
            </Link>
            <button type="button" className={s.menuButton} onClick={() => menu.current?.close()}>
              Close
            </button>
          </div>
          <nav aria-label="Phone menu">
            <ul className={`${s.menuList} lettering`}>{links}</ul>
          </nav>
          <p className={s.menuContact}>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            {whatsappLink && <a href={whatsappLink}>WhatsApp</a>}
          </p>
        </div>
      </dialog>
    </header>
  )
}
