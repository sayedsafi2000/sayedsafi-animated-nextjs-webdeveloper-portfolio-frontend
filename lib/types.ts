export type ApiProject = {
  _id: string
  title: string
  description: string
  category?: string
  image?: string
  tags?: string[]
  link?: string
  github?: string
  featured?: boolean
  isCustomCode?: boolean
  order?: number
  createdAt?: string
  updatedAt?: string
}

export type ApiService = {
  _id: string
  title: string
  description: string
  features?: string[]
  price?: string
  active?: boolean
}

export type ApiPost = {
  _id: string
  title: string
  slug: string
  excerpt?: string
  content?: string
  category?: string
  tags?: string[]
  image?: string
  imageAlt?: string
  readTime?: string
  featured?: boolean
  views?: number
  date?: string
  publishedAt?: string
  createdAt?: string
  updatedAt?: string
  ratingsAverage?: number
  ratingsCount?: number
  commentsCount?: number
}

/** One post with its text and the search settings from the admin. */
export type ApiArticle = ApiPost & {
  published?: boolean
  allowComments?: boolean
  author?: { name?: string; bio?: string }
  seoTitle?: string
  metaDescription?: string
  ogTitle?: string
  ogImage?: string
  ogDescription?: string
  canonicalUrl?: string
  robots?: { index?: boolean; follow?: boolean }
}

export type ApiComment = { _id: string; name: string; message: string; rating?: number; createdAt: string }

export type ApiAd = {
  _id: string
  title: string
  description?: string
  image?: string
  link: string
  priority?: number
  createdAt?: string
}

/** `widths` lists the AVIF sizes that sit next to the file, see components/Shot.tsx. */
export type Picture = { src: string; width: number; height: number; widths?: number[] }

/** What a project page says. `more` holds the sections of a description that has no written case study yet. */
export type CaseStudy = {
  /** One sentence, shown under the name. */
  what: string
  story: string[]
  did: string[]
  has: string[]
  stack: string[]
  post?: { slug: string; label: string }
  more?: { title: string; lines: string[] }[]
}
