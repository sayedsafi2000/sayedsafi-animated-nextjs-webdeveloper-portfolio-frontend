import type { ListedPost } from '@/components/blog/PostList'
import { pictureWorks, postDate, type Project } from '@/lib/content'
import { formatDate, isBangla, whole } from '@/lib/text'
import type { ApiPost, Picture } from '@/lib/types'

/** What the list needs to know about a post, without the rest. */
export const listed = (p: ApiPost): ListedPost => ({
  slug: p.slug,
  title: p.title,
  excerpt: p.excerpt,
  topic: p.category,
  tags: p.tags ?? [],
  iso: postDate(p),
  date: whole(formatDate(postDate(p))),
  readTime: p.readTime && whole(p.readTime),
  views: p.views ?? 0,
  bangla: isBangla(p.title),
})

/** The project a post is about, if there is one. */
export const projectOf = (slug: string, projects: Project[]) => projects.find((p) => p.study.post?.slug === slug)

/** The picture of a post: the screenshot of its project, or its own picture if that still exists. */
export async function pictureOf(post: ApiPost, project?: Project): Promise<Picture | undefined> {
  if (project) return project.shot
  if (!(await pictureWorks(post.image))) return undefined
  return { src: post.image as string, width: 1200, height: 630 }
}
