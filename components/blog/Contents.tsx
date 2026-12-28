'use client'

import { useEffect, useRef, useState } from 'react'
import type { Part } from '@/lib/article'
import s from './Contents.module.css'

/** The parts of an article. Wide windows keep the list beside the text and mark the part being read. */
export default function Contents({ parts, label }: { parts: Part[]; label: string }) {
  const [reading, setReading] = useState('')
  const details = useRef<HTMLDetailsElement>(null)

  // Closed on phones, so the article starts right away; open where it stands beside the text.
  useEffect(() => {
    if (details.current && window.matchMedia('(min-width: 1024px)').matches) details.current.open = true
  }, [])

  useEffect(() => {
    const heads = parts.map((p) => document.getElementById(p.id)).filter((h): h is HTMLElement => Boolean(h))
    const passed = new Set<string>()
    // A heading is "being read" once it passed the upper third of the window. The watched area
    // reaches far above the window, so headings that a long jump skips are counted too.
    const watch = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? passed.add(e.target.id) : passed.delete(e.target.id)))
        setReading(heads.filter((h) => passed.has(h.id)).pop()?.id ?? '')
      },
      { rootMargin: '1000000px 0px -66% 0px' },
    )
    heads.forEach((h) => watch.observe(h))
    return () => watch.disconnect()
  }, [parts])

  return (
    <nav className={s.contents} aria-label={label}>
      <details ref={details}>
        <summary>{label}</summary>
        <ol>
          {parts.map((p) => (
            <li key={p.id}>
              <a href={`#${p.id}`} aria-current={reading === p.id ? 'location' : undefined}>
                {p.text}
              </a>
            </li>
          ))}
        </ol>
      </details>
    </nav>
  )
}
