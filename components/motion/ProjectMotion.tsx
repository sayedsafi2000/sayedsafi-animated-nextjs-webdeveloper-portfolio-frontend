'use client'

import { gsap, MOTION, useGSAP } from '@/lib/gsap'

/** Project page: the phone screen and the next project move along the rail with the scroll. */
export default function ProjectMotion() {
  useGSAP(() => {
    const phone = document.querySelector<HTMLElement>('[data-phone] img')
    const next = document.querySelector<HTMLElement>('[data-next]')
    const nextShot = next?.querySelector<HTMLElement>('[data-next-shot]')
    const mm = gsap.matchMedia()

    mm.add(MOTION, () => {
      if (phone)
        gsap.fromTo(
          phone,
          { yPercent: 0 },
          { yPercent: -6, ease: 'none', scrollTrigger: { trigger: phone, start: 'top 40%', end: 'bottom top', scrub: 0.3 } },
        )
      if (nextShot)
        gsap.fromTo(
          nextShot,
          { xPercent: 26 },
          { xPercent: 0, ease: 'none', scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 45%', scrub: 0.3 } },
        )
    })
    return () => mm.revert()
  })
  return null
}
