import type { MetadataRoute } from 'next'
import { getPosts, getProjects, postDate } from '@/lib/content'
import { projectHref } from '@/lib/links'
import { SITE_URL } from '@/lib/profile'

export const revalidate = 3600

const newest = (dates: (string | undefined)[]) => dates.filter(Boolean).sort().pop()

/**
 * Every page that opens. The dates are real ones: posts use the day they were
 * published, because the backend sets their "updated" date again on every visit.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, posts] = await Promise.all([getProjects(), getPosts()])
  const page = (path: string, lastModified?: string) => ({ url: `${SITE_URL}${path}`, ...(lastModified && { lastModified }) })
  return [
    page('/'),
    page('/about'),
    page('/projects', newest(projects.map((p) => p.updatedAt))),
    ...projects.map((p) => page(projectHref(p), p.updatedAt)),
    page('/services'),
    page('/blog', newest(posts.map(postDate))),
    ...posts.map((p) => page(`/blog/${p.slug}`, postDate(p))),
    page('/contact'),
  ]
}
