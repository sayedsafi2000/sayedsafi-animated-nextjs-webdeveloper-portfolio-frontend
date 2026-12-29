import { profile } from '@/lib/profile'
import s from './Numbers.module.css'

const { years, projects, clients, repositories, stars } = profile.numbers

const facts = [
  { number: years, of: 'years of experience' },
  { number: projects, of: 'projects' },
  { number: clients, of: 'happy clients' },
  { number: repositories, of: 'GitHub repositories' },
  { number: stars, of: 'GitHub stars' },
]

export default function Numbers() {
  return (
    <dl className={s.numbers}>
      {facts.map(({ number, of }) => (
        <div key={of}>
          <dt>{of}</dt>
          <dd>{number}</dd>
        </div>
      ))}
    </dl>
  )
}
