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

export type ApiService = { _id: string; title: string; description: string; active?: boolean }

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
