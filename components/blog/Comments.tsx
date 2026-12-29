'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import form from '@/components/ContactForm.module.css'
import { API } from '@/lib/api-url'
import { formatDate, isBangla } from '@/lib/text'
import type { ApiComment } from '@/lib/types'
import Stars, { STAR } from './Stars'
import stars from './Stars.module.css'
import s from './Comments.module.css'

type Field = 'name' | 'email' | 'message'
type Errors = Partial<Record<Field, string>>
type Props = { slug: string; initial: ApiComment[]; total: number; pages: number; allowed: boolean }

const PER_PAGE = 10

const check = (v: Record<Field, string>): Errors => {
  const errors: Errors = {}
  if (v.name.length < 2) errors.name = 'Write your name, at least 2 letters.'
  if (v.email && !/^\S+@\S+\.\S{2,}$/.test(v.email)) errors.email = 'Write an email address like name@example.com, or leave it empty.'
  if (v.message.length < 5) errors.message = 'Write at least 5 letters.'
  return errors
}

/** Comments are part of the page. The newest ones are fetched again when a reader gets near them. */
export default function Comments({ slug, initial, total, pages, allowed }: Props) {
  const section = useRef<HTMLElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const [comments, setComments] = useState(initial)
  const [count, setCount] = useState(Math.max(total, initial.length))
  const [page, setPage] = useState({ now: 1, last: pages })
  const [more, setMore] = useState<'idle' | 'loading' | 'failed'>('idle')
  const [errors, setErrors] = useState<Errors>({})
  const [rating, setRating] = useState(0)
  const [over, setOver] = useState(0)
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')

  const url = `${API}/blog/${encodeURIComponent(slug)}/comments`

  const read = async (n: number) => {
    const res = await fetch(`${url}?limit=${PER_PAGE}&page=${n}`)
    if (!res.ok) throw new Error(String(res.status))
    const data = (await res.json()).data
    setComments((old) => {
      const fresh: ApiComment[] = data.comments ?? []
      const known = new Set(fresh.map((c) => c._id))
      return n === 1 ? fresh : [...old.filter((c) => !known.has(c._id)), ...fresh]
    })
    setCount(data.stats?.commentsCount ?? 0)
    setPage({ now: n, last: data.pagination?.pages ?? n })
  }

  useEffect(() => {
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        near.disconnect()
        read(1).catch(() => {}) // the comments that came with the page stay
      },
      { rootMargin: '600px' },
    )
    if (section.current) near.observe(section.current)
    return () => near.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug])

  const showMore = async () => {
    setMore('loading')
    try {
      await read(page.now + 1)
      setMore('idle')
    } catch {
      setMore('failed')
    }
  }

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const text = (name: string) => String(data.get(name) ?? '').trim()
    const values = { name: text('name'), email: text('email'), message: text('message') }
    const found = check(values)
    setErrors(found)
    const first = (Object.keys(found) as Field[])[0]
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    setState('sending')
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name,
          message: values.message,
          website: text('website'),
          ...(values.email && { email: values.email }),
          ...(rating && { rating }),
        }),
      })
      if (!res.ok) throw new Error(String(res.status))
      const answer = (await res.json()).data
      if (answer?.comment) {
        setComments((old) => [answer.comment, ...old])
        setCount(answer.stats?.commentsCount ?? count + 1)
      }
      formRef.current?.reset()
      setRating(0)
      setState('sent')
    } catch {
      setState('failed')
    }
  }

  const field = (name: Field, label: string, props: Record<string, unknown>) => {
    const Tag = name === 'message' ? 'textarea' : 'input'
    return (
      <div className={form.field}>
        <label htmlFor={`comment-${name}`}>{label}</label>
        <Tag
          id={`comment-${name}`}
          name={name}
          aria-invalid={errors[name] ? true : undefined}
          aria-describedby={errors[name] ? `comment-${name}-error` : undefined}
          onInput={() => {
            if (errors[name]) setErrors((old) => ({ ...old, [name]: undefined }))
            if (state === 'sent' || state === 'failed') setState('idle')
          }}
          {...props}
        />
        {errors[name] && (
          <p className={form.error} id={`comment-${name}-error`}>
            {errors[name]}
          </p>
        )}
      </div>
    )
  }

  if (!allowed && comments.length === 0) return null

  return (
    <section ref={section} id="comments" className={`wrap ${s.comments}`} aria-labelledby="comments-title">
      <div>
        <h2 id="comments-title" className="heading">
          {count === 0 ? 'Comments' : count === 1 ? '1 comment' : `${count} comments`}
        </h2>
        {comments.length === 0 ? (
          <p className={s.none}>Nobody has commented yet. You can be the first.</p>
        ) : (
          <ol className={s.list}>
            {comments.map((c) => (
              <li key={c._id}>
                <p className={s.who}>
                  <b>{c.name}</b>
                  <time dateTime={c.createdAt}>{formatDate(c.createdAt)}</time>
                  {Boolean(c.rating) && <Stars value={c.rating as number} />}
                </p>
                <p className={s.said} lang={isBangla(c.message) ? 'bn' : undefined}>
                  {c.message}
                </p>
              </li>
            ))}
          </ol>
        )}
        {page.now < page.last && (
          <button type="button" className="btn" onClick={showMore} disabled={more === 'loading'}>
            {more === 'loading' ? 'Loading…' : 'Show more comments'}
          </button>
        )}
        <p className={s.problem} role="status">
          {more === 'failed' && 'The next comments did not load. Try again.'}
        </p>
      </div>

      {allowed && (
        <form ref={formRef} className={`${form.form} ${s.form}`} onSubmit={submit} noValidate aria-labelledby="write-title">
          <h3 id="write-title">Write a comment</h3>
          {field('name', 'Your name', { type: 'text', autoComplete: 'name', required: true, maxLength: 80 })}
          {field('email', 'Your email (optional, not shown)', {
            type: 'email',
            autoComplete: 'email',
            inputMode: 'email',
            spellCheck: false,
          })}
          <fieldset className={stars.pick}>
            <legend>Your rating of this article (optional)</legend>
            <div className={stars.row} onPointerLeave={() => setOver(0)}>
              {[1, 2, 3, 4, 5].map((n) => (
                <label key={n} onPointerEnter={(e) => e.pointerType === 'mouse' && setOver(n)}>
                  <input type="radio" name="rating" value={n} checked={rating === n} onChange={() => setRating(n)} />
                  <svg viewBox="0 0 20 20" aria-hidden="true" data-on={n <= (over || rating) || undefined}>
                    <path d={STAR} />
                  </svg>
                  <span className="sr-only">{n === 1 ? '1 star' : `${n} stars`}</span>
                </label>
              ))}
              {rating > 0 && (
                <button type="button" className={stars.clear} onClick={() => setRating(0)}>
                  Remove rating
                </button>
              )}
            </div>
          </fieldset>
          {field('message', 'Your comment', { rows: 4, required: true, maxLength: 2000 })}
          {/* People don't see this field. Programs that fill in everything do. */}
          <div className={s.trap} aria-hidden="true">
            <label>
              Website
              <input type="text" name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <button type="submit" className="btn" disabled={state === 'sending'}>
            {state === 'sending' ? 'Posting…' : 'Post comment'}
          </button>
          <p className={form.status} role="status" data-state={state}>
            {state === 'sent' && 'Your comment is posted.'}
            {state === 'failed' && 'Your comment was not posted. Try again in a moment.'}
          </p>
        </form>
      )}
    </section>
  )
}
