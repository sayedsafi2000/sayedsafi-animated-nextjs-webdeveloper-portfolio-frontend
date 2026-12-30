'use client'

import { gsap, PHONE_MOTION, PLAIN_MOTION, SCENE, ScrollTrigger, useGSAP } from '@/lib/gsap'
import Weaving from './Weaving'

const headerHeight = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header')) || 64

/** First screen: project screens run behind Safi like shuttles and leave their threads in the cloth. */
function Loom() {
  useGSAP(() => {
    const loom = document.querySelector<HTMLElement>('[data-loom]')
    const hero = loom?.closest<HTMLElement>('section')
    if (!loom || !hero) return
    const mm = gsap.matchMedia()

    const weave = (scrollTrigger: ScrollTrigger.Vars, overlap: number) => {
      const shown = (el: HTMLElement) => getComputedStyle(el).display !== 'none'
      const bands = gsap.utils.toArray<HTMLElement>('[data-band]', loom).filter(shown)
      const screens = gsap.utils.toArray<HTMLElement>('[data-screen]', loom).filter(shown)
      const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { ...scrollTrigger, invalidateOnRefresh: true } })
      screens.forEach((screen, i) => {
        screen.querySelector('img')?.setAttribute('loading', 'eager')
        const back = screen.offsetLeft < 0 // every second shuttle runs from left to right
        const start = () => (back ? -screen.offsetLeft - screen.offsetWidth : screen.offsetLeft - loom.clientWidth)
        const way = () => loom.clientWidth + screen.offsetWidth + 2 * start()
        const at = i * (1 - overlap)
        // the threads follow the middle of the screen
        const half = (start() + screen.offsetWidth / 2) / way()
        tl.fromTo(screen, { x: 0 }, { x: () => (back ? 1 : -1) * way(), duration: 1 }, at)
        tl.fromTo(
          bands[i],
          { clipPath: back ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 0% 100%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1 - 2 * half },
          at + half,
        )
      })
    }

    mm.add(SCENE, () =>
      weave({ trigger: hero, start: () => `top ${headerHeight()}px`, end: 'bottom bottom', scrub: 0.5 }, 0.42),
    )
    mm.add(PHONE_MOTION, () =>
      weave({ trigger: loom, start: 'top 75%', end: 'bottom 25%', scrub: 0.4 }, 0.45),
    )
    return () => mm.revert()
  })
  return null
}

/** Selected projects: the check of the next project is woven over the last one, then its screens and its words come in. */
function ProjectScene() {
  useGSAP((_, contextSafe) => {
    const scene = document.querySelector<HTMLElement>('[data-scene]')
    if (!scene) return
    const projects = gsap.utils.toArray<HTMLElement>('[data-project]', scene)
    const part = (project: HTMLElement, name: string) => project.querySelector<HTMLElement>(`[data-${name}]`)!
    const mm = gsap.matchMedia()

    /** One cloth is woven while it comes into view. */
    const weaveIn = (project: HTMLElement, i: number, end: ScrollTrigger.Vars['end']) =>
      gsap
        .timeline({
          defaults: { ease: 'none', duration: 0.7 },
          scrollTrigger: { trigger: part(project, 'mat'), start: 'top bottom', end, scrub: 0.3 },
        })
        .from(part(project, 'warp'), { yPercent: -100 })
        .from(part(project, 'weft'), { xPercent: i % 2 ? -100 : 100 }, 0.3)

    mm.add(SCENE, () => {
      const weaving = 1
      const hold = 0.55
      const begin = (i: number) => hold * 0.7 + (i - 1) * (weaving + hold)
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: scene,
          start: () => `top ${headerHeight()}px`,
          end: 'bottom bottom',
          scrub: 0.4,
          invalidateOnRefresh: true,
        },
      })

      projects.slice(1).forEach((project, k) => {
        const at = begin(k + 1)
        const ribbons = (name: string) => project.querySelectorAll(`[data-${name}] i`)
        const mat = part(project, 'mat')
        const screens = part(project, 'screens')
        // like a shuttle: one project comes from the right, the next from the left
        const outside = () =>
          k % 2 ? -(screens.offsetLeft + screens.offsetWidth + 80) : mat.clientWidth - screens.offsetLeft + 80

        ribbons('warp').forEach((ribbon, n) => {
          tl.fromTo(ribbon, { yPercent: n % 2 ? 101 : -101 }, { yPercent: 0, duration: 0.34 }, at + n * 0.022)
        })
        ribbons('weft').forEach((ribbon, n) => {
          tl.fromTo(ribbon, { xPercent: n % 2 ? 101 : -101 }, { xPercent: 0, duration: 0.36 }, at + 0.26 + n * 0.035)
        })
        // the plain colour behind the threads closes the last gaps between them
        tl.fromTo(part(project, 'base'), { opacity: 0 }, { opacity: 1, duration: 0.3 }, at + 0.6)
        tl.fromTo(screens, { x: outside }, { x: 0, duration: 0.5, ease: 'power2.out' }, at + 0.5)
      })
      tl.to({}, { duration: hold * 0.7 })

      // The words do not hang on the scrollbar: a visitor who stops half way would see two projects mixed.
      // Their sheet comes down in one go when the screens of the next project arrive, and goes up again on the way back.
      const turn = () =>
        projects.forEach((project, i) => project.toggleAttribute('data-here', i > 0 && tl.time() >= begin(i) + weaving / 2))
      tl.eventCallback('onUpdate', turn)
      scene.dataset.woven = ''

      weaveIn(projects[0], 0, () => `top ${headerHeight()}px`)

      // Tabbing to a link in a project that is not on the loom yet goes to that project.
      const show = contextSafe!((e: FocusEvent) => {
        const i = projects.findIndex((p) => p.contains(e.target as Node))
        const st = tl.scrollTrigger
        if (i < 0 || !st) return
        const box = (e.target as HTMLElement).getBoundingClientRect()
        const there = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2)
        if (there && projects[i].contains(there)) return
        const time = i === 0 ? 0 : begin(i) + weaving + hold / 3
        st.scroll(st.start + (time / tl.duration()) * (st.end - st.start))
        ScrollTrigger.update()
        scene.dataset.now = '' // no waiting for the keyboard
        st.getTween()?.progress(1)
        turn()
        scene.getBoundingClientRect()
        delete scene.dataset.now
      })
      scene.addEventListener('focusin', show)
      return () => {
        delete scene.dataset.woven
        projects.forEach((project) => project.removeAttribute('data-here'))
        scene.removeEventListener('focusin', show)
      }
    })

    // Phones and tall windows: the projects follow each other.
    mm.add(PLAIN_MOTION, () => {
      projects.forEach((project, i) => weaveIn(project, i, 'top 25%'))
    })
    return () => mm.revert()
  })
  return null
}

export default function HomeMotion() {
  useGSAP(() => {
    // Late fonts can change heights: measure again once they are in.
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  })
  return (
    <>
      <Loom />
      <Weaving />
      <ProjectScene />
    </>
  )
}
