'use client'

import { gsap, MOTION, useGSAP } from '@/lib/gsap'

/**
 * Everything marked with data-slide moves along its rail to its stop while it
 * enters the window. The value is the distance in hundredths of the window
 * width; with a minus sign it comes from the left. Phones move half as far.
 */
export default function SlideMotion() {
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION, () => {
      gsap.utils.toArray<HTMLElement>('[data-slide]').forEach((el) => {
        if (el.getBoundingClientRect().top + window.scrollY < window.innerHeight) return // already at its stop
        const share = Number(el.dataset.slide) / 100
        gsap.from(el, {
          x: () => window.innerWidth * share * (window.innerWidth < 1024 ? 0.5 : 1),
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 45%', scrub: 0.3, invalidateOnRefresh: true },
        })
      })
    })
    return () => mm.revert()
  })
  return null
}
