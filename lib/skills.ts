import type { Project } from '@/lib/content'

/** The tags of a project in lower case, plus "wordpress" for everything that is not custom code. */
export const projectTags = (p: Project) =>
  (p.tags ?? []).map((t) => t.toLowerCase().replace(/\.$/, '')).concat(p.isCustomCode ? [] : ['wordpress'])
