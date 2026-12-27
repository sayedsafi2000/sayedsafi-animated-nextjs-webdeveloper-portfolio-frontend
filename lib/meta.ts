import type { Metadata } from 'next'
import { profile } from '@/lib/profile'

type Page = { title: string; description: string; path: string; type?: 'website' | 'article' | 'profile' }

/** Title, description, one canonical address and the matching share data for a page. */
export const pageMeta = ({ title, description, path, type = 'website' }: Page): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title: `${title} | ${profile.name}`, description, url: path, siteName: profile.name, locale: 'en_US', type },
  twitter: { card: 'summary_large_image', title: `${title} | ${profile.name}`, description },
})
