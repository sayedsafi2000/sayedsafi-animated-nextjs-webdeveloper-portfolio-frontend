import { kurta, shirt } from '@/data/checks'
import { clothValues, patch } from '@/lib/cloth'

/** Safi's own cloths change with the theme, so they are written into the head of every page once. */
const own = (time: 'day' | 'night') =>
  Object.entries({ shirt, kurta })
    .flatMap(([name, cloth]) => Object.entries(clothValues(cloth[time])).map(([key, value]) => `--${name}-${key}:${value}`))
    // the theme switch shows a patch of the cloth it leads to
    .concat(`--other-theme:${patch(shirt[time === 'day' ? 'night' : 'day'])}`)
    .join(';')

export const ownCloth = `:root{${own('day')}}.dark{${own('night')}}`
