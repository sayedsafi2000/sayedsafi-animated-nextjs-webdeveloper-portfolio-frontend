import Link from 'next/link'
import Cloth from '@/components/Cloth'
import type { Project } from '@/lib/content'
import { mainServices, smallServices } from '@/lib/profile'
import type { ApiService } from '@/lib/types'
import s from './Services.module.css'

/** Three large services, each beside the cloth of its first example. The four small ones stand on a sheet next to them. */
export default function Services({ projects, services }: { projects: Project[]; services: ApiService[] }) {
  const small = smallServices.flatMap((title) => services.find((x) => x.title === title) ?? [])

  return (
    <section className={`wrap ${s.section}`} id="services" aria-labelledby="services-title">
      <h2 id="services-title" className="heading">
        Services
      </h2>

      <ul className={s.large}>
        {mainServices.map((service) => {
          const examples = service.examples.flatMap((slug) => projects.find((p) => p.slug === slug) ?? [])
          return (
            <li key={service.id}>
              <div className={s.strip} data-weave>
                {examples[0] && <Cloth check={examples[0].check} />}
              </div>
              <div>
                <h3>
                  <Link href={`/services#${service.id}`}>{service.name}</Link>
                </h3>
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

      <div className={s.small}>
        <h3 className="sr-only">I also do</h3>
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
