import type { CSSProperties } from 'react'
import { education, experience, years, type Stint } from '@/lib/profile'
import s from './Timeline.module.css'

const FIRST = 2017

/**
 * Wide screens: the row of each entry, and how many years its text may run
 * over, so that short stints share a row and nothing collides.
 */
const rows: Record<string, [row: number, span: number]> = {
  'Webcoronet IT, Sylhet': [1, 3],
  'CSL IT, Dhaka': [1, 2],
  'Opstel IT, Sylhet': [2, 4],
  'GoBangla Solution': [3, 4],
  'B.T.R.I High School': [1, 3],
  'Metropolitan University, Sylhet': [1, 5],
  'Moulvibazar Polytechnic Institute': [2, 5],
}

/**
 * Work and study drawn on one scale of years. Each strip starts and ends where
 * the job or course did; the ones still going run off the edge of the page.
 */
export default function Timeline({ headingLevel = 2 }: { headingLevel?: 1 | 2 }) {
  const last = Math.max(new Date().getFullYear(), 2026)
  const count = last - FIRST + 1
  const scale = Array.from({ length: count }, (_, i) => FIRST + i)
  const H = `h${headingLevel}` as 'h1' | 'h2'
  const Sub = headingLevel === 1 ? 'h2' : 'h3'

  const list = (items: Stint[], kind: 'work' | 'study') => (
    <ol className={`${s.list} ${s[kind]}`}>
      {items.map((it) => {
        const from = it.from - FIRST
        const to = (it.to ?? last) - FIRST + 1
        const style = {
          '--from': from,
          '--to': to,
          '--col': `${from + 1} / ${to + 1}`,
          '--row': rows[it.place]?.[0],
          '--text': (rows[it.place]?.[1] ?? to - from) / (to - from),
        } as CSSProperties
        return (
          <li key={it.place} style={style} className={it.to === null ? s.now : undefined}>
            <span className={s.strip} data-strip aria-hidden="true" />
            <div className={s.text}>
              <p className={s.when}>{years(it)}</p>
              <h4>{it.title}</h4>
              <p className={s.where}>{it.place}</p>
              <p className={s.what}>{it.text}</p>
            </div>
          </li>
        )
      })}
    </ol>
  )

  return (
    <section
      className={s.section}
      id="experience"
      aria-labelledby="experience-title"
      style={{ '--count': count } as CSSProperties}
      data-timeline
    >
      <H id="experience-title" className={`heading ${s.title}`}>
        Experience and education
      </H>
      <div className={s.chart}>
        <ol className={s.scale} aria-hidden="true">
          {scale.map((y) => (
            <li key={y}>{y}</li>
          ))}
        </ol>
        <Sub className={s.kind}>Work</Sub>
        {list(experience, 'work')}
        <Sub className={s.kind}>Education</Sub>
        {list(education, 'study')}
      </div>
    </section>
  )
}
