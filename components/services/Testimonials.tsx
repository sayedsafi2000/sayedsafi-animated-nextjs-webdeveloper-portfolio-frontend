import { testimonials } from '@/data/testimonials'
import s from './Testimonials.module.css'

/** Shows confirmed reviews only. Nothing is rendered while none is confirmed. */
export default function Testimonials() {
  const real = testimonials.filter((t) => t.confirmed)
  if (real.length === 0) return null

  return (
    <section className={`wrap ${s.section}`} aria-labelledby="reviews-title">
      <h2 id="reviews-title" className="heading">
        What clients say
      </h2>
      {real.map((t) => (
        <figure key={t.name}>
          <blockquote>{t.words}</blockquote>
          <figcaption>
            <b>{t.name}</b>, {t.role}
          </figcaption>
        </figure>
      ))}
    </section>
  )
}
