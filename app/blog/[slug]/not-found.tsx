import Link from 'next/link'
import Unfinished from '@/components/site/Unfinished'
import { getPosts } from '@/lib/content'
import { isBangla, shown } from '@/lib/text'

/** For a wrong address, and for posts that the backend cannot open at the moment. */
export default async function ArticleNotFound() {
  const posts = await getPosts()
  return (
    <Unfinished title="This article can’t be opened">
      <p>The address may be wrong, or the article is being repaired. These are ready to read:</p>
      <ul>
        {posts.slice(0, 6).map((p) => (
          <li key={p.slug} lang={isBangla(p.title) ? 'bn' : undefined}>
            <Link href={`/blog/${p.slug}`}>{shown(p.title)}</Link>
          </li>
        ))}
      </ul>
    </Unfinished>
  )
}
