import { postDate } from '@/lib/content'
import { mainSkills, moreSkills, portrait, profile, questions, SITE_URL } from '@/lib/profile'
import type { ApiArticle, ApiPost } from '@/lib/types'

const personId = `${SITE_URL}/#person`

/** Search data for the whole site. Pages add their own next to it. */
export const siteGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': personId,
      name: profile.name,
      alternateName: [profile.fullName, 'sayedsafi', 'sayedsafi2000'],
      url: SITE_URL,
      image: `${SITE_URL}${portrait.src}`,
      jobTitle: profile.jobTitle,
      email: `mailto:${profile.email}`,
      worksFor: { '@type': 'Organization', name: 'Asad Snapper' },
      alumniOf: ['Metropolitan University, Sylhet', 'Moulvibazar Polytechnic Institute'].map((name) => ({
        '@type': 'CollegeOrUniversity',
        name,
      })),
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Boteshwor',
        addressLocality: profile.city,
        postalCode: profile.postalCode,
        addressCountry: 'BD',
      },
      knowsLanguage: [...profile.languages],
      knowsAbout: [...mainSkills.map((s) => s.name), ...moreSkills, 'E-commerce'],
      sameAs: profile.social.map((s) => s.href),
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: profile.name,
      inLanguage: 'en',
      publisher: { '@id': personId },
    },
  ],
}

export const breadcrumbs = (trail: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((step, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: step.name,
    item: `${SITE_URL}${step.path}`,
  })),
})

export const projectList = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: `Projects by ${profile.name}`,
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    url: `${SITE_URL}${item.path}`,
  })),
})

export const projectWork = (p: { name: string; what: string; path: string; image: string; link?: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'CreativeWork',
  name: p.name,
  description: p.what,
  url: `${SITE_URL}${p.path}`,
  image: p.image.startsWith('/') ? `${SITE_URL}${p.image}` : p.image,
  creator: { '@id': personId },
  ...(p.link && { sameAs: p.link }),
})

export const profilePage = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: `${SITE_URL}/about`,
  mainEntity: { '@id': personId },
}

export const faqPage = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: questions.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

export const blogList = (posts: ApiPost[]) => ({
  '@context': 'https://schema.org',
  '@type': 'Blog',
  '@id': `${SITE_URL}/blog#blog`,
  url: `${SITE_URL}/blog`,
  name: `Blog by ${profile.name}`,
  author: { '@id': personId },
  blogPost: posts.map((p) => ({
    '@type': 'BlogPosting',
    headline: p.title,
    url: `${SITE_URL}/blog/${p.slug}`,
    datePublished: postDate(p),
  })),
})

type ArticleFacts = { words: number; comments: number; image?: string; lang: string }

export const articleData = (post: ApiArticle, { words, comments, image, lang }: ArticleFacts) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: post.title,
  description: post.metaDescription || post.excerpt,
  url: `${SITE_URL}/blog/${post.slug}`,
  mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  ...(image && { image: image.startsWith('/') ? `${SITE_URL}${image}` : image }),
  datePublished: postDate(post),
  author: { '@type': 'Person', '@id': personId, name: profile.name, url: `${SITE_URL}/about` },
  publisher: { '@id': personId },
  articleSection: post.category,
  keywords: post.tags,
  wordCount: words,
  commentCount: comments,
  inLanguage: lang,
})

export const contactPage = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  url: `${SITE_URL}/contact`,
  mainEntity: { '@id': personId },
}
