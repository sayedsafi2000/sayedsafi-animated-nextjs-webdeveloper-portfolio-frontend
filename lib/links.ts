import type { Project } from '@/lib/content'

/** Address of a project page. */
export const projectHref = (p: Pick<Project, '_id' | 'slug'>) => `/projects/${p._id}`
