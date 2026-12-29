'use client'

import { gsap, MOTION, ScrollTrigger, useGSAP } from '@/lib/gsap'

const origin: Record<string, string> = { left: '0 50%', right: '100% 50%', down: '50% 0', up: '50% 100%' }

/** A filter can bring a block from further down into the first window. There it has to be whole at once. */
const onRefresh = (self: ScrollTrigger) => {
  if (self.start >= 0) return
  self.disable(false)
  self.animation?.progress(1)
}

/**
 * The three movements every page shares, all tied to scrolling:
 *
 * data-thread   a coloured row or column is drawn, from the side in the value
 * data-weave    the cloth inside is woven: first the threads down, then across
 * data-slide    a block moves to its place; the value is the distance in
 *               hundredths of the window width, with a minus sign from the left
 *
 * Words are never hidden. What the first window shows is finished from the start,
 * and at the end of the page everything has arrived (that is what `clamp` is for).
 */
export default function Weaving() {
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION, () => {
      // A thread is drawn inside its row, so the row says where it is. The rest is measured itself.
      const find = (name: string) =>
        gsap.utils.toArray<HTMLElement>(`[data-${name}]`).filter((el) => {
          const box = (name === 'thread' ? el.parentElement ?? el : el).getBoundingClientRect()
          return box.top + window.scrollY >= window.innerHeight
        })

      find('thread').forEach((thread) => {
        const from = thread.dataset.thread ?? 'left'
        const down = from === 'down' || from === 'up'
        gsap.from(thread, {
          [down ? 'scaleY' : 'scaleX']: 0,
          transformOrigin: origin[from],
          ease: 'none',
          scrollTrigger: {
            trigger: thread.parentElement,
            start: 'top 98%',
            end: down ? 'clamp(top 45%)' : 'clamp(top 72%)',
            scrub: 0.3,
            onRefresh,
          },
        })
      })

      find('weave').forEach((el, i) => {
        gsap
          .timeline({
            defaults: { ease: 'none', duration: 0.7 },
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'clamp(top 35%)', scrub: 0.3, onRefresh },
          })
          .from(el.querySelector('[data-warp]'), { yPercent: -100 })
          .from(el.querySelector('[data-weft]'), { xPercent: i % 2 ? -100 : 100 }, 0.3)
      })

      find('slide').forEach((el) => {
        const share = Number(el.dataset.slide) / 100
        gsap.from(el, {
          x: () => window.innerWidth * share * (window.innerWidth < 1024 ? 0.5 : 1),
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'clamp(top 45%)',
            scrub: 0.3,
            invalidateOnRefresh: true,
            onRefresh,
          },
        })
      })
    })

    // Filters, comments and late fonts change the height of the page: measure again right away.
    let height = document.body.offsetHeight
    const watch = new ResizeObserver(() => {
      if (document.body.offsetHeight === height) return
      height = document.body.offsetHeight
      ScrollTrigger.refresh()
    })
    watch.observe(document.body)
    return () => {
      watch.disconnect()
      mm.revert()
    }
  })
  return null
}
