import { getPosts, postDate } from '@/lib/content'
import { profile, SITE_URL } from '@/lib/profile'

export const revalidate = 3600

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;')

/** The blog for feed readers. Posts that cannot be opened are not in it. */
export async function GET() {
  const posts = (await getPosts()).slice(0, 20)
  const newest = posts[0] ? new Date(postDate(posts[0])).toUTCString() : new Date().toUTCString()

  const items = posts
    .map((p) => {
      const url = `${SITE_URL}/blog/${p.slug}`
      const topics = [p.category, ...(p.tags ?? [])].filter((t): t is string => Boolean(t))
      return `    <item>
      <title>${escape(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escape(p.excerpt ?? '')}</description>
      <pubDate>${new Date(postDate(p)).toUTCString()}</pubDate>
      <dc:creator>${escape(profile.name)}</dc:creator>
${topics.map((t) => `      <category>${escape(t)}</category>`).join('\n')}
    </item>`
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${escape(profile.name)}, blog</title>
    <link>${SITE_URL}/blog</link>
    <description>Articles by ${escape(profile.name)} about software, artificial intelligence and online security, in English and Bangla.</description>
    <language>en</language>
    <lastBuildDate>${newest}</lastBuildDate>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}
