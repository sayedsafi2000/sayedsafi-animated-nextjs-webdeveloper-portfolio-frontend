'use client'

import { useEffect } from 'react'
import { API } from '@/lib/api-url'

/** The backend counts a view each time a post is asked for. This asks without downloading the post again. */
export default function CountView({ slug }: { slug: string }) {
  useEffect(() => {
    fetch(`${API}/blog/${encodeURIComponent(slug)}?view`, { method: 'HEAD', mode: 'no-cors', keepalive: true }).catch(() => {})
  }, [slug])
  return null
}
