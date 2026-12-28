import s from './Stars.module.css'

export const STAR = 'M10 1.6l2.6 5.5 6 .8-4.4 4.2 1.1 6L10 15.2 4.7 18.1l1.1-6L1.4 7.9l6-.8z'

/** A given rating, for example next to a comment. */
export default function Stars({ value }: { value: number }) {
  return (
    <span className={s.stars} role="img" aria-label={`${value} of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} viewBox="0 0 20 20" aria-hidden="true" data-on={n <= Math.round(value) || undefined}>
          <path d={STAR} />
        </svg>
      ))}
    </span>
  )
}
