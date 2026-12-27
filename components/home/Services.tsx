import Link from 'next/link'
import type { Project } from '@/lib/content'
import { mainServices, smallServices } from '@/lib/profile'
import type { ApiService } from '@/lib/types'
import s from './Services.module.css'

export default function Services({ projects, services }: { projects: Project[]; services: ApiService[] }) {
  const small = smallServices.flatMap((title) => services.find((x) => x.title === title) ?? [])

  return (
    <section className={s.section} id="services" aria-labelledby="services-title">
      <h2 id="services-title" className={`heading ${s.title}`}>
        Services
      </h2>

      <ul className={s.bands} data-bands>
        {mainServices.map((service) => {
          const examples = service.examples.flatMap((slug) => projects.find((p) => p.slug === slug) ?? [])
          return (
            <li key={service.id} data-band>
              <Link href={`/services#${service.id}`} className={`${s.name} lettering`}>
                {service.name}
              </Link>
              <div className={s.side}>
                <p>{service.text}</p>
                <p className={s.examples}>
                  {examples.length > 1 ? 'Examples: ' : 'Example: '}
                  {examples.map((p) => p.name).join(', ')}
                </p>
              </div>
            </li>
          )
        })}
      </ul>

      <div className={s.more}>
        <h3>I also do</h3>
        <dl>
          {small.map((x) => (
            <div key={x._id}>
              <dt>{x.title}</dt>
              <dd>{x.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
