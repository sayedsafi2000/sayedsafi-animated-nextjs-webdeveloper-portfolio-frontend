'use client'

import { useRef } from 'react'
import { gsap, MOTION, PHONE_MOTION, SCENE, ScrollTrigger, useGSAP } from '@/lib/gsap'

const headerHeight = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header')) || 64

/** Hero: the rail of boards runs behind Safi while the page scrolls. */
function HeroRail() {
  useGSAP(() => {
    const hero = document.getElementById('hero')
    const rail = hero?.querySelector<HTMLElement>('[data-rail]')
    const boards = hero?.querySelector<HTMLElement>('[data-boards]')
    if (!hero || !rail || !boards) return
    const mm = gsap.matchMedia()

    mm.add(SCENE, () => {
      gsap.to(rail, {
        x: () => Math.min(0, hero.clientWidth - rail.scrollWidth),
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: () => `top ${headerHeight()}px`,
          end: 'bottom bottom',
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
      })
    })

    mm.add(PHONE_MOTION, () => {
      gsap.to(boards, {
        x: () => Math.max(-window.innerWidth * 0.9, hero.clientWidth - boards.scrollWidth),
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.4, invalidateOnRefresh: true },
      })
    })
    return () => mm.revert()
  })
  return null
}

/** Selected projects: each board slides across the one before it. */
function ProjectScene() {
  useGSAP((_, contextSafe) => {
    const scene = document.querySelector<HTMLElement>('[data-scene]')
    if (!scene) return
    const boards = gsap.utils.toArray<HTMLElement>('[data-board]', scene)
    const mm = gsap.matchMedia()

    mm.add(SCENE, () => {
      const hold = 0.4
      const tl = gsap.timeline({
        defaults: { ease: 'none', duration: 1 },
        scrollTrigger: {
          trigger: scene,
          start: () => `top ${headerHeight()}px`,
          end: 'bottom bottom',
          scrub: 0.4,
        },
      })
      boards.slice(1).forEach((board, i) => {
        const side = i % 2 ? -1 : 1
        const at = hold + i * (1 + hold)
        tl.fromTo(board, { xPercent: 100 * side, x: 0 }, { xPercent: 0, x: 0 }, at)
        tl.fromTo(boards[i], { xPercent: 0 }, { xPercent: -14 * side, immediateRender: false }, at)
      })
      tl.to({}, { duration: hold })

      // Tabbing to a link on a board that is still outside the window scrolls to that board.
      const show = contextSafe!((e: FocusEvent) => {
        const i = boards.findIndex((b) => b.contains(e.target as Node))
        const st = tl.scrollTrigger
        if (i < 0 || !st) return
        const box = (e.target as HTMLElement).getBoundingClientRect()
        const covered = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2)
        if (covered && boards[i].contains(covered)) return
        const time = i === 0 ? 0 : hold + (i - 1) * (1 + hold) + 1 + hold / 2
        window.scrollTo({ top: st.start + (time / tl.duration()) * (st.end - st.start) })
      })
      scene.addEventListener('focusin', show)
      return () => scene.removeEventListener('focusin', show)
    })

    mm.add(PHONE_MOTION, () => {
      gsap.utils.toArray<HTMLElement>('[data-shot]', scene).forEach((shot) => {
        gsap.from(shot, {
          x: 48,
          ease: 'none',
          scrollTrigger: { trigger: shot, start: 'top bottom', end: 'top 55%', scrub: 0.3 },
        })
      })
    })
    return () => mm.revert()
  })
  return null
}

/** Timeline strips draw from left to right. The text is always there. */
function TimelineStrips() {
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

/** Service boards ease to their stops. */
function ServiceBands() {
  useGSAP(() => {
    const bands = gsap.utils.toArray<HTMLElement>('[data-bands] [data-band]')
    const mm = gsap.matchMedia()
    mm.add(MOTION, () => {
      bands.forEach((band, i) => {
        gsap.from(band, {
          // towards the open side, so the first letters are never cut off
          x: () => window.innerWidth * (i % 2 ? -0.05 : 0.05),
          ease: 'none',
          scrollTrigger: { trigger: band, start: 'top bottom', end: 'top 50%', scrub: 0.4, invalidateOnRefresh: true },
        })
      })
    })
    return () => mm.revert()
  })
  return null
}

export default function HomeMotion() {
  const ready = useRef(false)
  useGSAP(() => {
    if (ready.current) return
    ready.current = true
    // Late fonts can change heights: measure again once they are in.
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  })
  return (
    <>
      <HeroRail />
      <TimelineStrips />
      <ProjectScene />
      <ServiceBands />
    </>
  )
}
