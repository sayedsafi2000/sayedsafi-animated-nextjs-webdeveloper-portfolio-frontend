'use client'

import { gsap, MOTION, useGSAP } from '@/lib/gsap'
import Weaving from './Weaving'

/** Project page: the phone screen scrolls a little inside its frame. */
export default function ProjectMotion() {
  useGSAP(() => {
    const phone = document.querySelector<HTMLElement>('[data-phone] img')
    if (!phone) return
    const mm = gsap.matchMedia()
    mm.add(MOTION, () => {
      gsap.to(phone, {
        yPercent: -5,
        ease: 'none',
        scrollTrigger: { trigger: phone, start: 'top 40%', end: 'bottom top', scrub: 0.3 },
      })
    })
    return () => mm.revert()
  })
  return <Weaving />
}
