import type { Metadata } from 'next'
import { profile } from '@/lib/profile'
import type { ShareImage } from '@/lib/share'

type Page = {
  title: string
  description: string
  path: string
  image: ShareImage
  type?: 'website' | 'article' | 'profile'
}

/** What search results show for the home page. */
export const home = {
  title: 'Sayed Safi, full-stack web developer in Sylhet, Bangladesh',
  description:
    'Full-stack web developer from Sylhet, Bangladesh. Online stores, business websites and custom software with Next.js, React, Node.js, MedusaJS, MongoDB and WordPress.',
}

/** Title, description, one canonical address and the matching share data for a page. */
export const pageMeta = ({ title, description, path, image, type = 'website' }: Page): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title: `${title} | ${profile.name}`,
    description,
    url: path,
    siteName: profile.name,
    locale: 'en_US',
    type,
    images: [image],
  },
  twitter: {
    card: 'summary_large_image',
    creator: profile.xHandle,
    title: `${title} | ${profile.name}`,
    description,
    images: [image],
  },
})
