'use client'

import { gsap, MOTION, useGSAP } from '@/lib/gsap'
import SlideMotion from './SlideMotion'

/** Project page: the phone screen scrolls a little inside its frame, and the next project slides in. */
export default function ProjectMotion() {
  useGSAP(() => {
    const phone = document.querySelector<HTMLElement>('[data-phone] img')
    if (!phone) return
    const mm = gsap.matchMedia()
    mm.add(MOTION, () => {
      gsap.to(phone, {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: { trigger: phone, start: 'top 40%', end: 'bottom top', scrub: 0.3 },
      })
    })
    return () => mm.revert()
  })
  return <SlideMotion />
}
