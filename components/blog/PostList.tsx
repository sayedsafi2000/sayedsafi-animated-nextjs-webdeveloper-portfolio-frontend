'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { shown } from '@/lib/text'
import s from './PostList.module.css'

export type ListedPost = {
  slug: string
  title: string
  excerpt?: string
  topic?: string
  tags: string[]
  iso: string
  date: string
  readTime?: string
  views: number
  bangla: boolean
}

type Order = 'new' | 'read'
type Props = { posts: ListedPost[]; children: ReactNode }

const matches = (p: ListedPost, topic: string, words: string) => {
  if (topic && p.topic !== topic) return false
  const text = [p.title, p.excerpt, p.topic, ...p.tags].join(' ').toLowerCase()
  return words
    .toLowerCase()
    .split(/\s+/)
    .every((word) => text.includes(word))
}

/**
 * The list is chosen with one sentence: which topic, in which order, with which
 * words. `children` is the newest post shown large; it steps back as soon as
 * something is chosen, and the post then stands in the list like the others.
 */
export default function PostList({ posts, children }: Props) {
  const [topic, setTopic] = useState('')
  const [order, setOrder] = useState<Order>('new')
  const [words, setWords] = useState('')

  const topics = useMemo(() => {
    const count = new Map<string, number>()
    posts.forEach((p) => p.topic && count.set(p.topic, (count.get(p.topic) ?? 0) + 1))
    return Array.from(count).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  }, [posts])

  // The address carries the choice, so it can be shared: /blog?category=Cybersecurity&sort=read&search=phishing
  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const wanted = q.get('category')
    if (wanted && posts.some((p) => p.topic === wanted)) setTopic(wanted)
    if (q.get('sort') === 'read') setOrder('read')
    if (q.get('search')) setWords(q.get('search') as string)
  }, [posts])

  const choose = (next: { topic?: string; order?: Order; words?: string }) => {
    const now = { topic, order, words, ...next }
    setTopic(now.topic)
    setOrder(now.order)
    setWords(now.words)
    const q = new URLSearchParams()
    if (now.topic) q.set('category', now.topic)
    if (now.order === 'read') q.set('sort', 'read')
    if (now.words.trim()) q.set('search', now.words.trim())
    window.history.replaceState(null, '', q.size ? `?${q}` : window.location.pathname)
  }

  const chosen = Boolean(topic || words.trim() || order !== 'new')
  const visible = posts
    .filter((p) => matches(p, topic, words.trim()))
    .sort((a, b) => (order === 'read' ? b.views - a.views : 0) || b.iso.localeCompare(a.iso))
  const listed = chosen ? visible : visible.slice(1)

  return (
    <>
      <form className={s.sentence} role="search" aria-label="Choose posts" onSubmit={(e) => e.preventDefault()}>
        <p>
          Show me{' '}
          <label className={s.choice}>
            <span className="sr-only">Topic</span>
            <select value={topic} onChange={(e) => choose({ topic: e.target.value })}>
              <option value="">all posts</option>
              {topics.map(([name, n]) => (
                <option key={name} value={name}>
                  {name} ({n})
                </option>
              ))}
            </select>
          </label>
          ,{' '}
          <label className={s.choice}>
            <span className="sr-only">Order</span>
            <select value={order} onChange={(e) => choose({ order: e.target.value as Order })}>
              <option value="new">newest first</option>
              <option value="read">most read first</option>
            </select>
          </label>
          , that mention{' '}
          <label className={s.words}>
            <span className="sr-only">Words to look for</span>
            <input
              type="search"
              name="search"
              value={words}
              autoComplete="off"
              enterKeyHint="search"
              placeholder="any word"
              onChange={(e) => choose({ words: e.target.value })}
            />
          </label>
        </p>
      </form>

      <p className={chosen ? s.found : 'sr-only'} role="status">
        {visible.length === 0 ? 'No post fits this choice.' : visible.length === 1 ? '1 post' : `${visible.length} posts`}
        {chosen && (
          <button type="button" className="link" onClick={() => choose({ topic: '', order: 'new', words: '' })}>
            Show all posts
          </button>
        )}
      </p>

      {!chosen && children}

      <ol className={s.list}>
        {listed.map((p) => (
          <li key={p.slug}>
            <h2 lang={p.bangla ? 'bn' : undefined}>
              <Link href={`/blog/${p.slug}`}>{shown(p.title)}</Link>
            </h2>
            <div className={s.side}>
              {p.excerpt && <p lang={p.bangla ? 'bn' : undefined}>{p.excerpt}</p>}
              <p className={s.meta}>
                {p.topic && <span>{p.topic}</span>}
                <time dateTime={p.iso}>{p.date}</time>
                {p.readTime && <span>{p.readTime}</span>}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </>
  )
}
