import { projectNotes } from '@/data/projects'
import postImages from '@/data/share.json'
import { pictureWorks, type Project } from '@/lib/content'
import type { ApiArticle, Picture } from '@/lib/types'

/**
 * What a link shows on WhatsApp, Facebook, LinkedIn and X. Every page, project
 * and post has its own 1200 by 630 image in public/share, on the same cloths as
 * the site. A project or post that is added later shows its own picture until
 * it gets one.
 */
export type ShareImage = { url: string; width: number; height: number; alt: string }

/** Pictures are kept for a year by browsers and social networks. Raise this when an image is drawn anew. */
const VERSION = 3

const made = (name: string, alt: string): ShareImage => ({
  url: `/share/${name}.jpg?v=${VERSION}`,
  width: 1200,
  height: 630,
  alt,
})
const own = (p: Picture, alt: string): ShareImage => ({ url: p.src, width: p.width, height: p.height, alt })

export const shareImages = {
  home: made('home', 'Sayed Safi in a checked shirt behind a laptop. Full-stack web developer in Sylhet, Bangladesh.'),
  about: made('about', 'About me: Sayed Safi in a dark red kurta. Full-stack web developer in Sylhet, Bangladesh.'),
  projects: made('projects', 'Projects by Sayed Safi: screens of online stores and websites.'),
  services: made('services', 'Online stores, business websites and custom software by Sayed Safi.'),
  blog: made('blog', 'The blog of Sayed Safi: software, artificial intelligence and online security.'),
  contact: made('contact', 'Let’s talk about your project. Sayed Safi in a checked shirt behind a laptop.'),
}

export function projectShare(p: Project, type: string): ShareImage {
  const alt = `The home screen of ${p.name}, ${type} by Sayed Safi.`
  return projectNotes[p._id] ? made(`projects/${p.slug}`, alt) : own(p.shot, alt)
}

const path = (url = '') => url.split('?')[0]

export async function postShare(post: ApiArticle, picture?: Picture): Promise<ShareImage> {
  // A share image that was chosen in the admin comes first.
  const chosen = post.ogImage && path(post.ogImage) !== path(post.image) && (await pictureWorks(post.ogImage))
  if (chosen) return own({ src: post.ogImage as string, width: 1200, height: 630 }, post.title)
  // data/share.json holds the title each image was made for: a new title needs a new image.
  if ((postImages as Record<string, string>)[post.slug] === post.title) return made(`blog/${post.slug}`, post.title)
  return picture ? own(picture, post.title) : shareImages.blog
}
