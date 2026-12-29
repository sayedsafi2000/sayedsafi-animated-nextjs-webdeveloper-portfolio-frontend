'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { API } from '@/lib/api-url'
import type { ApiAd } from '@/lib/types'
import s from './Ads.module.css'

const count = (id: string, what: 'impression' | 'click') =>
  fetch(`${API}/ads/${id}/${what}`, { method: 'POST', mode: 'no-cors', keepalive: true }).catch(() => {})

/** Advertisements from the admin. One counts as seen when at least half of it was on the screen. */
export default function Ads({ ads }: { ads: ApiAd[] }) {
  const list = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          seen.unobserve(entry.target)
          count((entry.target as HTMLElement).dataset.id as string, 'impression')
        }),
      { threshold: 0.5 },
    )
    Array.from(list.current?.children ?? []).forEach((el) => seen.observe(el))
    return () => seen.disconnect()
  }, [ads])

  if (!ads.length) return null
  return (
    <aside className={`wrap ${s.ads}`} aria-label="Advertisement">
      <p>Advertisement</p>
      <ul ref={list}>
        {ads.map((ad) => {
          const lang = /[\u0980-\u09FF]/.test(ad.title) ? 'bn' : undefined
          return (
            <li key={ad._id} data-id={ad._id}>
              <a href={ad.link} target="_blank" rel="sponsored noopener" onClick={() => count(ad._id, 'click')} lang={lang}>
                {ad.image && (
                  <span className={s.picture}>
                    <Image src={ad.image} alt="" fill sizes="(min-width: 700px) 176px, 112px" />
                  </span>
                )}
                <span className={s.words}>
                  <b>{ad.title}</b>
                  {ad.description && <span>{ad.description}</span>}
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </aside>
  )
}
