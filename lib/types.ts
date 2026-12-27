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
