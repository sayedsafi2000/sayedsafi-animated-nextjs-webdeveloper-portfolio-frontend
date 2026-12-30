import { education, experience, years, type Stint } from '@/lib/profile'
import s from './Rows.module.css'

/** Work and study. The line above each row is a thread that is pulled across while the page scrolls. */
export default function Rows() {
  const list = (id: string, title: string, items: Stint[]) => (
    <section id={id} className={s.part} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="heading">
        {title}
      </h2>
      <ol className={s.rows}>
        {items.map((it, i) => (
          <li key={it.place}>
            <i data-thread={i % 2 ? 'right' : 'left'} />
            <p className={s.when}>{years(it)}</p>
            <div>
              <h3>{it.title}</h3>
              <p className={s.place}>{it.place}</p>
            </div>
            <p className={s.text}>{it.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )

  return (
    <div className={`wrap ${s.all}`}>
      {list('experience', 'Experience', experience)}
      {list('education', 'Education', education)}
    </div>
  )
}
