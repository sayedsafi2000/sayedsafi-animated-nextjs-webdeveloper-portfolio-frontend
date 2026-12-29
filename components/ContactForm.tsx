'use client'

import { usePathname } from 'next/navigation'
import { useRef, useState, type FormEvent } from 'react'
import { profile } from '@/lib/profile'
import s from './ContactForm.module.css'

type Field = 'name' | 'email' | 'message'
type Errors = Partial<Record<Field, string>>

/** What was typed so far. It survives a look at another page and is gone after a reload. */
const draft: Record<Field, string> = { name: '', email: '', message: '' }

const check = (values: Record<Field, string>): Errors => {
  const errors: Errors = {}
  if (values.name.trim().length < 2) errors.name = 'Write your name, at least 2 letters.'
  if (!/^\S+@\S+\.\S{2,}$/.test(values.email.trim())) errors.email = 'Write an email address like name@example.com.'
  if (values.message.trim().length < 10) errors.message = 'Write a few words about your project, at least 10 letters.'
  return errors
}

export default function ContactForm() {
  const pathname = usePathname()
  const form = useRef<HTMLFormElement>(null)
  const [errors, setErrors] = useState<Errors>({})
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const values = {
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      message: String(data.get('message') ?? ''),
    }
    const found = check(values)
    setErrors(found)
    const first = (Object.keys(found) as Field[])[0]
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    setState('sending')
    try {
      const res = await fetch('/api/leads/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
          page: 'contact',
          path: pathname || '/contact',
        }),
      })
      if (!res.ok) throw new Error(String(res.status))
      for (const name of Object.keys(draft) as Field[]) {
        draft[name] = ''
        const input = form.current?.elements.namedItem(name) as HTMLInputElement | null
        if (input) input.value = ''
      }
      setState('sent')
    } catch {
      setState('failed')
    }
  }

  const field = (name: Field, label: string, props: Record<string, unknown>) => {
    const Tag = name === 'message' ? 'textarea' : 'input'
    return (
      <div className={s.field}>
        <label htmlFor={`contact-${name}`}>{label}</label>
        <Tag
          id={`contact-${name}`}
          name={name}
          required
          defaultValue={draft[name]}
          aria-invalid={errors[name] ? true : undefined}
          aria-describedby={errors[name] ? `contact-${name}-error` : undefined}
          onInput={(e: FormEvent<HTMLInputElement | HTMLTextAreaElement>) => {
            draft[name] = e.currentTarget.value
            if (errors[name]) setErrors((old) => ({ ...old, [name]: undefined }))
            if (state === 'sent' || state === 'failed') setState('idle')
          }}
          {...props}
        />
        {errors[name] && (
          <p className={s.error} id={`contact-${name}-error`}>
            {errors[name]}
          </p>
        )}
      </div>
    )
  }

  return (
    <form ref={form} className={s.form} onSubmit={submit} noValidate aria-label="Contact form">
      {field('name', 'Your name', { type: 'text', autoComplete: 'name' })}
      {field('email', 'Your email', { type: 'email', autoComplete: 'email', inputMode: 'email', spellCheck: false })}
      {field('message', 'Your message', { rows: 5 })}
      <button type="submit" className={`btn ${s.send}`} disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      <p className={s.status} role="status" data-state={state}>
        {state === 'sent' && 'Your message is sent. I’ll answer by email.'}
        {state === 'failed' && (
          <>
            Your message was not sent. Try again, or write to <a href={`mailto:${profile.email}`}>{profile.email}</a>.
          </>
        )}
      </p>
    </form>
  )
}
