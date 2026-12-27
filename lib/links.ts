import type { Project } from '@/lib/content'

/** Address of a project page. */
export const projectHref = (p: Pick<Project, 'slug'>) => `/projects/${p.slug}`
