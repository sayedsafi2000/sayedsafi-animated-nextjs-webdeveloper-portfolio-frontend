import { rgb, type Check, type Threads } from '@/lib/cloth'

/**
 * Every cloth on the site: colours, and for how many threads each of them runs
 * before the next one starts. Change a number here and the cloth is woven anew.
 */
const twill = (...threads: Threads): Check => ({ threads })
const plain = (...threads: Threads): Check => ({ threads, plain: true })

/** The colours below are those of the project's own design. Its cloth is a little lighter, like washed cotton. */
const WASH = 0.14
const washed = ({ threads, plain }: Check): Check => ({
  plain,
  threads: threads.map(([colour, count]) => {
    const light = rgb(colour).map((v) => Math.round(v + (255 - v) * WASH))
    return [`#${light.map((v) => v.toString(16).padStart(2, '0')).join('')}`, count] as const
  }),
})

/** The shirt in the photo with the laptop. `night` is the same cloth in the dark theme. */
export const shirt = {
  day: plain(['#9db8f2', 64], ['#ffffff', 64]),
  night: plain(['#3a5cb0', 64], ['#1b2750', 64]),
}

/** The dark red kurta in the photo on the sofa. */
export const kurta = {
  day: twill(['#8c1f28', 40], ['#f6c7b2', 12], ['#8c1f28', 8], ['#f6c7b2', 12], ['#8c1f28', 40], ['#4a0d14', 16]),
  night: twill(['#741922', 40], ['#c08b7b', 12], ['#741922', 8], ['#c08b7b', 12], ['#741922', 40], ['#35080d', 16]),
}

/** A project lies on a check in the colours of its own design. The key is the page address in data/projects.ts. */
const checks: Record<string, Check> = {
  'musafir-store': twill(
    ['#f47a2c', 44], ['#ffffff', 10], ['#f47a2c', 6], ['#ffffff', 10],
    ['#f47a2c', 44], ['#ffffff', 20], ['#16213f', 6], ['#ffffff', 20],
  ),
  'pristine-press': plain(
    ['#8fd0ea', 52], ['#ffffff', 52], ['#1b6f99', 4],
    ['#ffffff', 8], ['#1b6f99', 4], ['#ffffff', 40],
  ),
  'meiselman-registry': twill(
    ['#1f5a53', 48], ['#f3e7d2', 14], ['#ee8a5a', 10],
    ['#f3e7d2', 14], ['#1f5a53', 48], ['#f3e7d2', 26],
  ),
  'gym-pro': twill(['#1a2748', 58], ['#33456f', 18], ['#ffd66b', 4], ['#33456f', 18], ['#1a2748', 58], ['#7fd3b5', 4]),
  'cbecbd': twill(['#85b737', 40], ['#ffffff', 24], ['#2b2f22', 4], ['#ffffff', 24], ['#85b737', 40], ['#cfe3a8', 28]),
  'sreemangal-tea-leaf': twill(
    ['#ceebb4', 56], ['#3f7a3f', 8], ['#ceebb4', 12], ['#3f7a3f', 8],
    ['#ceebb4', 56], ['#ffffff', 8], ['#996a3d', 4], ['#ffffff', 8],
  ),
  'online-piano-lessons': twill(
    ['#241a24', 44], ['#f6eef2', 8], ['#241a24', 10], ['#f6eef2', 8],
    ['#241a24', 44], ['#e3264f', 8], ['#241a24', 30], ['#f6eef2', 8],
  ),
  'finders': plain(
    ['#ddd3fb', 56], ['#ffffff', 18], ['#7e35e1', 6], ['#ffffff', 12],
    ['#7e35e1', 6], ['#ffffff', 18], ['#ddd3fb', 34], ['#f08a2c', 10],
  ),
  'pixelsbee': twill(
    ['#f3efe9', 52], ['#2a2420', 20], ['#f3efe9', 12], ['#e2262c', 6],
    ['#f3efe9', 12], ['#2a2420', 20], ['#f3efe9', 38],
  ),
  'gobangla-academy': twill(
    ['#faa173', 48], ['#fece96', 24], ['#21285a', 6],
    ['#fece96', 24], ['#faa173', 48], ['#ffe9cf', 10],
  ),
  'supreme-runners': twill(
    ['#687242', 44], ['#32353e', 10], ['#feb482', 12], ['#32353e', 10],
    ['#687242', 44], ['#bdd37c', 4], ['#32353e', 32], ['#bdd37c', 4],
  ),
  'ragib-rabeya-degree-college': plain(
    ['#0a9150', 64], ['#ffffff', 28], ['#0a9150', 6],
    ['#ffffff', 28], ['#f2c230', 6], ['#ffffff', 28],
  ),
  'asad-snapper': twill(
    ['#acc4da', 36], ['#6f97b2', 28], ['#acc4da', 36], ['#383843', 4], ['#acc4da', 8],
    ['#383843', 4], ['#acc4da', 8], ['#383843', 4], ['#acc4da', 32],
  ),
  'learn-with-gobangla': twill(
    ['#ffc70d', 72], ['#2a353a', 8], ['#ffffff', 8], ['#2a353a', 8],
    ['#ffffff', 8], ['#2a353a', 8], ['#ffc70d', 48],
  ),
  'roofingbox': twill(
    ['#2f3124', 48], ['#757c61', 24], ['#2f3124', 8],
    ['#757c61', 24], ['#2f3124', 48], ['#e0b45c', 8],
  ),
  'buyingpea': plain(
    ['#f4efe4', 40], ['#17705a', 40], ['#f4efe4', 40], ['#17705a', 6],
    ['#f4efe4', 12], ['#ef6a45', 6], ['#f4efe4', 16],
  ),
  'modhu': twill(
    ['#e9a820', 32], ['#fff3d6', 32], ['#e9a820', 32], ['#3f2514', 6],
    ['#e9a820', 20], ['#3f2514', 6], ['#fff3d6', 32],
  ),
  'ghorer-achar': twill(
    ['#c2410c', 44], ['#2b1a12', 6], ['#c2410c', 10], ['#fff6ed', 20],
    ['#5c7f3a', 20], ['#fff6ed', 20], ['#c2410c', 40],
  ),
  'gadgetbazar': twill(
    ['#0e1828', 64], ['#1f3448', 20], ['#2bd4a4', 6],
    ['#1f3448', 20], ['#0e1828', 40], ['#dd8d33', 10],
  ),
}

export const projectChecks = Object.fromEntries(Object.entries(checks).map(([slug, check]) => [slug, washed(check)]))

/** For a project that has no check of its own yet. */
export const spare = twill(['#c9d8f7', 72], ['#ffffff', 36], ['#2752c4', 6], ['#ffffff', 46])
