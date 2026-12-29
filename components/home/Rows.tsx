import { education, experience, years, type Stint } from '@/lib/profile'
import s from './Rows.module.css'

/** Work and study as wide rows, like the threads that run across a cloth. */
export default function Rows() {
  const list = (id: string, title: string, items: Stint[]) => (
    <section id={id} aria-labelledby={`${id}-title`}>
      <div className={s.head}>
        <i data-thread="left" />
        <h2 id={`${id}-title`} className="wrap">
          {title}
        </h2>
      </div>
      <ol className={s.rows}>
        {items.map((it, i) => (
          <li key={it.place} className="wrap">
            {i % 2 === 0 && <i data-thread={i % 4 ? 'left' : 'right'} />}
            <p className={s.when}>{years(it)}</p>
            <div>
              <h3>{it.title}</h3>
              <p>{it.place}</p>
            </div>
            <p className={s.text}>{it.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )

  return (
    <div className={s.all}>
      {list('experience', 'Experience', experience)}
      {list('education', 'Education', education)}
    </div>
  )
}
