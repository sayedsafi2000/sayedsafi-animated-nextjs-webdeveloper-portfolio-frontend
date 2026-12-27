import type { Kind } from '@/data/kinds'
import { projectNotes, type ProjectNote } from '@/data/projects'
import savedPosts from '@/data/snapshot/posts.json'
import savedProjects from '@/data/snapshot/projects.json'
import savedServices from '@/data/snapshot/services.json'
import { studyOf } from '@/lib/study'
import type { ApiPost, ApiProject, ApiService, CaseStudy, Picture } from '@/lib/types'

/**
 * Server-side content. Pages are built from the backend and refreshed every
 * hour. If the backend is down during a build, the saved copy in
 * data/snapshot is used. If it is down later, the request throws and Next.js
 * keeps serving the last good page.
 */
const API = (process.env.NEXT_PUBLIC_API_URL?.trim() || 'https://backend.sayedsafi.me/api').replace(/\/$/, '')
const HOUR = 3600
const mayUseSavedCopy = process.env.NEXT_PHASE === 'phase-production-build' || process.env.NODE_ENV !== 'production'

async function read<T>(path: string, pick: (body: any) => T | undefined, saved: T): Promise<T> {
  try {
    const res = await fetch(API + path, { next: { revalidate: HOUR }, signal: AbortSignal.timeout(8000) })
    if (!res.ok) throw new Error(`${path} answered ${res.status}`)
    const value = pick(await res.json())
    if (!value) throw new Error(`${path} sent no data`)
    return value
  } catch (error) {
    if (mayUseSavedCopy) return saved
    throw error
  }
}

export type Project = ApiProject & {
  slug: string
  name: string
  kind: Kind
  demo: boolean
  study: CaseStudy
  shot: Picture
  phone?: Picture
  board: string
  on: string
}

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

const shortName = (title: string) => title.split(/\s+[–—-]\s+/)[0].trim()

function kindOf(p: ApiProject): Kind {
  const text = `${p.category ?? ''} ${p.title}`.toLowerCase()
  if (/commerce|store|shop/.test(text)) return 'stores'
  if (/education|academy|school|college|learn/.test(text)) return 'education'
  if (/software|app\b/.test(text)) return 'software'
  return 'business'
}

function withNote(p: ApiProject): Project {
  const study = studyOf(p)
  const note: ProjectNote | undefined = projectNotes[p._id]
  if (note) return { ...p, ...note, study, demo: Boolean(note.demo), link: note.noLink ? undefined : p.link }
  const name = shortName(p.title)
  return {
    ...p,
    name,
    study,
    kind: kindOf(p),
    slug: slugify(name) || p._id,
    demo: /\b(demo|template)\b/i.test(p.description.slice(0, 400)),
    shot: { src: p.image || '/logo.png', width: 1600, height: 1000 },
    board: '#cdccd4',
    on: '#16203a',
  }
}

export async function getProjects(): Promise<Project[]> {
  const list = await read<ApiProject[]>('/projects?limit=100', (b) => b?.data?.projects, savedProjects as ApiProject[])
  return list.map(withNote)
}

export async function getServices(): Promise<ApiService[]> {
  return read<ApiService[]>('/services?limit=50&active=true', (b) => b?.data?.services, savedServices as ApiService[])
}

/**
 * These posts are known to open. Any other post is opened once before it is
 * listed, because the backend answers "Server error" for posts that are longer
 * than its limit. When the backend is fixed they come back on their own.
 */
const knownToOpen = new Set([
  'gym-pro-offline-gym-management-software-bangladesh',
  'ai-phishing-attacks-protection-guide-2026',
  'physical-ai-robotics-drones-2026',
  'zero-trust-security-explained-2026',
  'artificial-intelligence-2026-everyday-life',
  'chatgpt-complete-beginners-guide-2026',
])

async function opens(slug: string): Promise<boolean> {
  if (knownToOpen.has(slug)) return true
  try {
    const res = await fetch(`${API}/blog/${encodeURIComponent(slug)}`, {
      next: { revalidate: HOUR },
      signal: AbortSignal.timeout(8000),
    })
    return res.ok
  } catch {
    return false
  }
}

export const postDate = (p: ApiPost) => p.publishedAt || p.date || p.createdAt || ''

export async function getPosts(): Promise<ApiPost[]> {
  const list = await read<ApiPost[]>('/blog?published=true&limit=100', (b) => b?.data?.posts, savedPosts as ApiPost[])
  const open = await Promise.all(list.map((p) => opens(p.slug)))
  return list.filter((_, i) => open[i]).sort((a, b) => postDate(b).localeCompare(postDate(a)))
}
