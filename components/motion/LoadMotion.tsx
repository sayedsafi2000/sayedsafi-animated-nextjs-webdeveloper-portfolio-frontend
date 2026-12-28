'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

// The code may not arrive: a weak connection, or a new version went live meanwhile.
// Then nothing moves, and the page stays whole.
const nothing = { default: () => null }

const scenes = {
  home: dynamic(
    () =>
      import('./HomeMotion').catch(() => {
        // the held scenes go back to the plain layout, where every board is in view
        document.documentElement.classList.add('still')
        return nothing
      }),
    { ssr: false },
  ),
  wall: dynamic(() => import('./WallMotion').catch(() => nothing), { ssr: false }),
  project: dynamic(() => import('./ProjectMotion').catch(() => nothing), { ssr: false }),
  about: dynamic(() => import('./TimelineStrips').catch(() => nothing), { ssr: false }),
  slides: dynamic(() => import('./SlideMotion').catch(() => nothing), { ssr: false }),
}

/**
 * Loads the animation code after the page itself. Computers get it as soon as
 * the browser is idle; phones wait for the first touch or scroll.
 */
export default function LoadMotion({ scene }: { scene: keyof typeof scenes }) {
  const [on, setOn] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const start = () => setOn(true)
    if (window.scrollY > 0) return start()
    if (window.matchMedia('(min-width: 1024px)').matches) {
      if ('requestIdleCallback' in window) {
        const id = window.requestIdleCallback(start, { timeout: 1500 })
        return () => window.cancelIdleCallback(id)
      }
      const id = setTimeout(start, 300)
      return () => clearTimeout(id)
    }
    const events = ['scroll', 'touchstart', 'pointerdown', 'keydown'] as const
    events.forEach((e) => window.addEventListener(e, start, { once: true, passive: true }))
    return () => events.forEach((e) => window.removeEventListener(e, start))
  }, [])

  const Scene = scenes[scene]
  return on ? <Scene /> : null
}
