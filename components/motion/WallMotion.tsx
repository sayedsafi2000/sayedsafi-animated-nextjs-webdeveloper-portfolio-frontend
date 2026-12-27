'use client'

import { gsap, MOTION, useGSAP } from '@/lib/gsap'

/**
 * Projects page: the boards of a row slide along their rail to their stop while
 * the row enters the window, one row from the right and the next from the left.
 */
export default function WallMotion() {
  useGSAP(() => {
    const wall = document.querySelector<HTMLElement>('[data-wall]')
    if (!wall) return
    const mm = gsap.matchMedia()

    mm.add(`(min-width: 700px) and ${MOTION}`, () => {
      const slides = gsap.context(() => {})
      const hang = () => {
        slides.revert()
        const boards = gsap.utils.toArray<HTMLElement>('[data-drift]', wall).map((board) => {
          const row = Math.round(board.getBoundingClientRect().top + window.scrollY)
          return { board, row }
        })
        const rows = Array.from(new Set(boards.map((b) => b.row)))
        slides.add(() => {
          boards.forEach(({ board, row }) => {
            if (row < window.innerHeight) return // in view from the start, so already at its stop
            const side = rows.indexOf(row) % 2 ? -1 : 1
            gsap.from(board, {
              x: () => window.innerWidth * 0.07 * side,
              ease: 'none',
              scrollTrigger: {
                trigger: board.parentElement,
                start: 'top bottom',
                end: 'top 55%',
                scrub: 0.3,
                invalidateOnRefresh: true,
              },
            })
          })
        })
      }
      hang()
      // the filter changes which boards hang here
      const watch = new MutationObserver(hang)
      watch.observe(wall, { childList: true })
      return () => {
        watch.disconnect()
        slides.revert()
      }
    })
    return () => mm.revert()
  })
  return null
}
