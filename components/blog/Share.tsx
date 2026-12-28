'use client'

import { useEffect, useRef, useState } from 'react'
import s from './Share.module.css'

const labels = {
  idle: 'Share this article',
  copied: 'Link copied',
  failed: 'Copy the link from the address bar',
}

/** Phones open their own share sheet, computers copy the address. */
export default function Share({ title }: { title: string }) {
  const [state, setState] = useState<keyof typeof labels>('idle')
  const timer = useRef<ReturnType<typeof setTimeout>>()

  useEffect(() => () => clearTimeout(timer.current), [])

  const share = async () => {
    const url = window.location.origin + window.location.pathname
    if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
      await navigator.share({ title, url }).catch(() => {}) // closing the sheet is not an error
      return
    }
    try {
      await navigator.clipboard.writeText(url)
      setState('copied')
    } catch {
      setState('failed')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setState('idle'), 3000)
  }

  return (
    <>
      <button type="button" className={s.share} onClick={share}>
        {labels[state]}
      </button>
      <span className="sr-only" role="status">
        {state !== 'idle' && labels[state]}
      </span>
    </>
  )
}
