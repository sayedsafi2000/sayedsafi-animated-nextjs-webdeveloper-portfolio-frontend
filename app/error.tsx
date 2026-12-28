'use client'

import { profile } from '@/lib/profile'
import s from './not-found.module.css'

/** Stands in for a page that broke. A reload also fetches the files that did not arrive. */
export default function PageError() {
  return (
    <main id="main" className={s.page}>
      <h1 className="lettering">This page did not load</h1>
      <p>
        Check your connection and try again. If it keeps happening, write to{' '}
        <a href={`mailto:${profile.email}`} className="link">
          {profile.email}
        </a>
        .
      </p>
      <button type="button" className={`btn btn-fill ${s.again}`} onClick={() => window.location.reload()}>
        Try again
      </button>
    </main>
  )
}
