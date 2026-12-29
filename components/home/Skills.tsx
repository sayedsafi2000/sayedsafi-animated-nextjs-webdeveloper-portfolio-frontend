import Link from 'next/link'
import { patch } from '@/lib/cloth'
import type { Project } from '@/lib/content'
import { projectHref } from '@/lib/links'
import { mainSkills, moreSkills } from '@/lib/profile'
import { projectTags } from '@/lib/skills'
import s from './Skills.module.css'

/** Skills as columns, like the threads that run down a cloth. Every small check is a project that uses the skill. */
export default function Skills({ projects }: { projects: Project[] }) {
  return (
    <section className={s.section} id="skills" aria-labelledby="skills-title">
      <div className={`wrap ${s.head}`}>
        <h2 id="skills-title" className="heading">
          Skills
        </h2>
        <p>
          The number shows how many of my {projects.length} projects use it. I also work with{' '}
          {moreSkills.slice(0, -1).join(', ')} and {moreSkills[moreSkills.length - 1]}.
        </p>
      </div>

      <ul className={s.columns}>
        {mainSkills.map(({ name, match }, i) => {
          const used = projects.filter((p) => projectTags(p).some((t) => (match as readonly string[]).includes(t)))
          return (
            <li key={name}>
              <i data-thread={i % 2 ? 'up' : 'down'} />
              <h3>{name}</h3>
              <p>
                <b>{used.length}</b> <span>{used.length === 1 ? 'project' : 'projects'}</span>
              </p>
              <ul className={s.checks} aria-label={`Projects with ${name}`}>
                {used.map((p) => (
                  <li key={p.slug}>
                    <Link href={projectHref(p)}>
                      <b style={{ background: patch(p.check) }} />
                      <span translate="no">{p.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
