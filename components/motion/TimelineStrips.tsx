'use client'

import { gsap, MOTION, useGSAP } from '@/lib/gsap'

/** Timeline strips draw from left to right. The text is always there. */
export default function TimelineStrips() {
  useGSAP(() => {
    const strips = gsap.utils.toArray<HTMLElement>('[data-timeline] [data-strip]')
    const mm = gsap.matchMedia()
    mm.add(MOTION, () => {
      strips.forEach((strip) => {
        gsap.fromTo(
          strip,
          { '--drawn': 0 },
          {
            '--drawn': 1,
            ease: 'none',
            scrollTrigger: { trigger: strip, start: 'top 96%', end: 'top 62%', scrub: 0.3 },
          },
        )
      })
    })
    return () => mm.revert()
  })
  return null
}
