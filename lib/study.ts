import { caseStudies } from '@/data/case-studies'
import type { ApiProject, CaseStudy } from '@/lib/types'

/** The written case study, or the backend description itself for new and edited projects. */
export function studyOf(p: ApiProject): CaseStudy {
  const written = caseStudies[p._id]
  return written && written.source === p.description.length ? written : fromDescription(p)
}

const isBullet = (line: string) => /^[•*–-]\s/.test(line)
const isHeading = (line: string) =>
  /^\d+[.)]\s+\S/.test(line) || (line.length <= 42 && !isBullet(line) && !/[.!?:;,…]$/.test(line) && !line.includes(': '))

/** Lays out a plain-text description: the opening lines become the story, the rest becomes titled lists. */
export function fromDescription(p: Pick<ApiProject, 'description' | 'tags'>): CaseStudy {
  const lines = p.description
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
  const opening: string[] = []
  const more: { title: string; lines: string[] }[] = []

  lines.forEach((line, i) => {
    if (isHeading(line) && i < lines.length - 1) more.push({ title: line.replace(/^\d+[.)]\s+/, ''), lines: [] })
    else if (more.length) more[more.length - 1].lines.push(line.replace(/^[•*–-]\s+/, ''))
    else opening.push(line)
  })

  const text = opening.length ? opening : (more.shift()?.lines ?? [])
  const first = text[0]?.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? text[0] ?? ''
  const what = first.length > 170 ? `${first.slice(0, first.lastIndexOf(' ', 165))}…` : first
  const story = [text[0]?.slice(first.length).trim() ?? '', ...text.slice(1)].filter(Boolean)

  return { what, story, did: [], has: [], stack: p.tags ?? [], more: more.filter((x) => x.lines.length) }
}
