import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import LoadMotion from '@/components/motion/LoadMotion'
import Area from '@/components/services/Area'
import Testimonials from '@/components/services/Testimonials'
import Closing from '@/components/site/Closing'
import { getProjects, getServices } from '@/lib/content'
import { pageMeta } from '@/lib/meta'
import { mainServices, questions, smallServices } from '@/lib/profile'
import { breadcrumbs, faqPage } from '@/lib/schema'
import { shareImages } from '@/lib/share'
import s from './services.module.css'

export const revalidate = 3600

export const metadata: Metadata = pageMeta({
  title: 'Services: online stores, websites and software',
  description:
    'Online stores with WooCommerce or MedusaJS, business websites with WordPress, and custom software with React and Node.js. Also SEO, design, content and marketing.',
  path: '/services',
  image: shareImages.services,
})

export default async function ServicesPage() {
  const [projects, services] = await Promise.all([getProjects(), getServices()])
  const small = smallServices.flatMap((title) => services.find((x) => x.title === title) ?? [])

  return (
    <>
      <main id="main">
        <div className={`wrap ${s.intro}`}>
          <h1 className="display">Services</h1>
          <p>
            I build online stores, business websites and custom software. I also help with search engines, design,
            content and marketing.
          </p>
        </div>

        {mainServices.map((service) => {
          const { includes } = service
          return (
            <Area
              key={service.id}
              service={service}
              points={
                Array.isArray(includes) ? includes : (services.find((x) => x.title === includes.from)?.features ?? [])
              }
              examples={service.examples.flatMap((slug) => projects.find((p) => p.slug === slug) ?? [])}
            />
          )
        })}

        <section id="more" className={`wrap ${s.more}`} aria-labelledby="more-title">
          <h2 id="more-title" className="heading">
            I also do
          </h2>
          <dl>
            {small.map((x) => (
              <div key={x._id}>
                <dt>{x.title}</dt>
                <dd>
                  <p>{x.description}</p>
                  {x.features && x.features.length > 0 && <p className={s.points}>{x.features.join(', ')}</p>}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <Testimonials />

        <section className={`wrap ${s.questions}`} aria-labelledby="questions-title">
          <h2 id="questions-title" className="heading">
            Questions
          </h2>
          <div className={s.answers}>
            {questions.map(({ q, a }) => (
              <div key={q}>
                <h3>{q}</h3>
                <p>{a}</p>
              </div>
            ))}
          </div>
        </section>

        <Closing title="What do you need?" />
      </main>
      <LoadMotion scene="page" />
      <JsonLd data={faqPage} />
      <JsonLd data={breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }])} />
    </>
  )
}
