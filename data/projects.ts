import type { Kind } from '@/data/kinds'
import type { Picture } from '@/lib/types'

/**
 * What the backend does not store: the page address, a short name, saved
 * screenshots and board colours. The key is the project's id in the backend.
 * A project that is not listed here still gets a page, built from its own data.
 */
export type ProjectNote = {
  slug: string
  name: string
  kind: Kind
  /** Template or demo builds, as their own descriptions say. */
  demo?: true
  /** The address in the backend no longer opens this project. Remove the line when it does. */
  noLink?: true
  shot: Picture
  phone?: Picture
  /** Board colour, taken from the project's own design, and the text colour that reads on it. */
  board: string
  on: string
}

const wide = (slug: string, height = 1200, width = 1920): Picture => ({
  src: `/work/${slug}.webp`,
  width,
  height,
  widths: [480, 800, 1200, 1920],
})
const phone = (slug: string): Picture => ({
  src: `/work/${slug}-phone.webp`,
  width: 780,
  height: 1688,
  widths: [320, 640],
})

export const projectNotes: Record<string, ProjectNote> = {
  '69456d31aca4aecc1d0fbce8': {
    slug: 'musafir-store',
    name: 'Musafir Store',
    kind: 'stores',
    shot: wide('musafir-store'),
    phone: phone('musafir-store'),
    board: '#f47a2c',
    on: '#241004',
  },
  '69e3a355ea42dd7f2c8ac185': {
    slug: 'pristine-press',
    name: 'Pristine Press',
    kind: 'business',
    shot: wide('pristine-press'),
    phone: phone('pristine-press'),
    board: '#b9dfee',
    on: '#0f3347',
  },
  '69e3a407639e816f98244afc': {
    slug: 'meiselman-registry',
    name: 'Meiselman Registry',
    kind: 'business',
    shot: wide('meiselman-registry'),
    phone: phone('meiselman-registry'),
    board: '#1f4a45',
    on: '#f6efe2',
  },
  '69e7d57c62ae91f6a5e00849': {
    slug: 'gym-pro',
    name: 'Gym Pro',
    kind: 'software',
    shot: { src: '/work/gym-pro.webp', width: 422, height: 630, widths: [422] },
    board: '#141d33',
    on: '#eef1f8',
  },
  '69456d32aca4aecc1d0fbcf2': {
    slug: 'cbecbd',
    name: 'CBECBD',
    kind: 'stores',
    shot: wide('cbecbd'),
    phone: phone('cbecbd'),
    board: '#82b440',
    on: '#13200a',
  },
  '6ab8049d44b124e1bdae277a': {
    slug: 'sreemangal-tea-leaf',
    name: 'Sreemangal Tea Leaf',
    kind: 'stores',
    shot: wide('sreemangal-tea-leaf'),
    phone: phone('sreemangal-tea-leaf'),
    board: '#c6e7a2',
    on: '#14301a',
  },
  '69e34465fedcd414c0dd9f18': {
    slug: 'online-piano-lessons',
    name: 'Online Piano Lessons',
    kind: 'education',
    noLink: true, // the address now leads to another company
    shot: { src: '/work/online-piano-lessons.webp', width: 961, height: 523, widths: [480, 800] },
    board: '#2a1b22',
    on: '#f7eef1',
  },
  '69456d31aca4aecc1d0fbcec': {
    slug: 'finders',
    name: 'Finders',
    kind: 'business',
    noLink: true, // the address has no valid certificate, browsers show a warning
    shot: wide('finders', 1049),
    board: '#eee8fb',
    on: '#1f1247',
  },
  '69456d31aca4aecc1d0fbcef': {
    slug: 'pixelsbee',
    name: 'PixelsBee',
    kind: 'business',
    noLink: true, // the address now shows another website
    shot: wide('pixelsbee', 1048),
    board: '#e9e6e2',
    on: '#231f1c',
  },
  '69456d32aca4aecc1d0fbcf5': {
    slug: 'gobangla-academy',
    name: 'GOBangla Academy',
    kind: 'education',
    noLink: true, // the address now leads to another website
    shot: wide('gobangla-academy', 1046),
    board: '#e59a62',
    on: '#24130a',
  },
  '69456d33aca4aecc1d0fbcf8': {
    slug: 'supreme-runners',
    name: 'Supreme Runners',
    kind: 'business',
    shot: wide('supreme-runners'),
    board: '#fda36b',
    on: '#2a1207',
  },
  '69456d33aca4aecc1d0fbcfb': {
    slug: 'ragib-rabeya-degree-college',
    name: 'Ragib Rabeya Degree College',
    kind: 'education',
    shot: wide('ragib-rabeya-degree-college', 1049),
    board: '#12733d',
    on: '#f2fbf5',
  },
  '69456d33aca4aecc1d0fbcfe': {
    slug: 'asad-snapper',
    name: 'Asad Snapper',
    kind: 'business',
    shot: wide('asad-snapper', 1048),
    board: '#7f9fbe',
    on: '#0e1b28',
  },
  '69456d33aca4aecc1d0fbd01': {
    slug: 'learn-with-gobangla',
    name: 'Learn With GoBangla',
    kind: 'education',
    shot: wide('learn-with-gobangla', 1045),
    board: '#f8c30a',
    on: '#231b02',
  },
  '6ab806249b323df5f6688f56': {
    slug: 'roofingbox',
    name: 'RoofingBox',
    kind: 'business',
    demo: true,
    shot: wide('roofingbox'),
    phone: phone('roofingbox'),
    board: '#3a3826',
    on: '#f7f1e0',
  },
  '6ab805e29b323df5f6688f19': {
    slug: 'buyingpea',
    name: 'BuyingPea',
    kind: 'stores',
    demo: true,
    shot: wide('buyingpea'),
    phone: phone('buyingpea'),
    board: '#17705a',
    on: '#eefaf6',
  },
  '6ab805a544b124e1bdae27b8': {
    slug: 'modhu',
    name: 'Modhu',
    kind: 'stores',
    demo: true,
    shot: wide('modhu'),
    phone: phone('modhu'),
    board: '#e2a21f',
    on: '#2a1a03',
  },
  '6ab8056244b124e1bdae27a4': {
    slug: 'ghorer-achar',
    name: 'Ghorer Achar',
    kind: 'stores',
    demo: true,
    shot: { src: '/work/ghorer-achar.webp', width: 927, height: 630, widths: [480, 800] },
    board: '#c2410c',
    on: '#fff4ec',
  },
  '6ab8051644b124e1bdae2790': {
    slug: 'gadgetbazar',
    name: 'GadgetBazar',
    kind: 'stores',
    demo: true,
    shot: wide('gadgetbazar'),
    phone: phone('gadgetbazar'),
    board: '#0f1b2b',
    on: '#e9fbf6',
  },
}

/** Shown large on the home page, in this order. */
export const selectedSlugs = ['musafir-store', 'pristine-press', 'meiselman-registry', 'gym-pro']
