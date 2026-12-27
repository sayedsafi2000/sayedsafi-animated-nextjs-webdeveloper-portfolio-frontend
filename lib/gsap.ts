import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/** Pinned scroll scenes run only here. Phones, tall windows and reduced motion get the plain layout. */
export const SCENE = '(min-width: 1024px) and (min-aspect-ratio: 5/4) and (prefers-reduced-motion: no-preference)'
export const PHONE_MOTION = '(max-width: 1023.98px) and (prefers-reduced-motion: no-preference)'
export const MOTION = '(prefers-reduced-motion: no-preference)'

export { gsap, ScrollTrigger, useGSAP }
