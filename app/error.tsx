'use client'

import Unfinished from '@/components/site/Unfinished'
import { profile } from '@/lib/profile'

/** Stands in for a page that broke. A reload also fetches the files that did not arrive. */
export default function PageError() {
  return (
    <Unfinished title="This page did not load">
      <p>
        Check your connection and try again. If it keeps happening, write to{' '}
        <a href={`mailto:${profile.email}`} className="link">
          {profile.email}
        </a>
        .
      </p>
      <button type="button" className="btn" onClick={() => window.location.reload()}>
        Try again
      </button>
    </Unfinished>
  )
}
