'use client'

import { useTheme } from 'next-themes'
import { useEffect } from 'react'
import { flushSync } from 'react-dom'
import { paper } from '@/lib/theme'
import s from './Header.module.css'

type WithTransition = Document & { startViewTransition?: (update: () => void) => unknown }

/** Shows a patch of the cloth it leads to: the shirt at night, or the shirt by day. */
export default function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme()

  // The address bar of phones takes the colour of the page.
  useEffect(() => {
    const colour = paper[resolvedTheme as keyof typeof paper]
    if (colour) document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', colour))
  }, [resolvedTheme])

  const flip = () => {
    const next = resolvedTheme === 'dark' ? 'light' : 'dark'
    const doc = document as WithTransition
    if (doc.startViewTransition) doc.startViewTransition(() => flushSync(() => setTheme(next)))
    else setTheme(next)
  }

  return (
    <button type="button" className={s.theme} onClick={flip}>
      <span className={s.patch} aria-hidden="true" />
      <span className={s.whenLight}>
        Dark<span className="sr-only"> theme</span>
      </span>
      <span className={s.whenDark}>
        Light<span className="sr-only"> theme</span>
      </span>
    </button>
  )
}
