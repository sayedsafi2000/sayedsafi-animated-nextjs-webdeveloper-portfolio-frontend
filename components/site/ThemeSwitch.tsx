'use client'

import { useTheme } from 'next-themes'
import { useEffect } from 'react'
import { flushSync } from 'react-dom'
import { wall } from '@/lib/theme'
import s from './Header.module.css'

type WithTransition = Document & { startViewTransition?: (update: () => void) => unknown }

/** A light switch: "Lights off" gives the dark theme, "Lights on" the light one. */
export default function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme()

  // The address bar of phones takes the colour of the wall.
  useEffect(() => {
    const colour = wall[resolvedTheme as keyof typeof wall]
    if (colour) document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', colour))
  }, [resolvedTheme])

  const flip = () => {
    const next = resolvedTheme === 'dark' ? 'light' : 'dark'
    const doc = document as WithTransition
    if (doc.startViewTransition) doc.startViewTransition(() => flushSync(() => setTheme(next)))
    else setTheme(next)
  }

  return (
    <button type="button" className={s.lights} onClick={flip}>
      <span className={s.rocker} aria-hidden="true" />
      <span className={s.whenLight}>
        Lights off<span className="sr-only">, use the dark theme</span>
      </span>
      <span className={s.whenDark}>
        Lights on<span className="sr-only">, use the light theme</span>
      </span>
    </button>
  )
}
