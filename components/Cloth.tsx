import { clothStyle, type Check } from '@/lib/cloth'
import s from './Cloth.module.css'

type Props = {
  /** The cloth of a project, or one of Safi's own. */
  check: Check | 'shirt' | 'kurta'
  /** Cut into ribbons, so that the scroll scenes can weave it thread by thread. */
  ribbons?: boolean
  /** Weaves itself once when the page opens. */
  intro?: boolean
}

const WARP = 8 // ribbons of one repeat each: enough for a frame of 1200 by 900 pixels
const WEFT = 6

/** Fills the nearest positioned parent with a woven check. It lies behind pictures; nothing is ever written on it. */
export default function Cloth({ check, ribbons, intro }: Props) {
  const own = typeof check === 'string'
  const cut = (n: number) => (ribbons ? Array.from({ length: n }, (_, i) => <i key={i} />) : null)
  return (
    <div
      className={`${s.cloth} ${own ? s[check] : ''} ${ribbons ? s.ribbons : ''} ${intro ? s.intro : ''}`}
      style={own ? undefined : clothStyle(check)}
      aria-hidden="true"
      data-cloth
    >
      {ribbons && <div className={s.base} data-base />}
      <div className={s.warp} data-warp>
        {cut(WARP)}
      </div>
      <div className={s.weft} data-weft>
        {cut(WEFT)}
      </div>
    </div>
  )
}
