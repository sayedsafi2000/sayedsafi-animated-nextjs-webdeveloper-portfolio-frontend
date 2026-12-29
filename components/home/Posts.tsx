import Link from 'next/link'
import { postDate } from '@/lib/content'
import { formatDate, isBangla, shown, whole } from '@/lib/text'
import type { ApiPost } from '@/lib/types'
import s from './Posts.module.css'

/** The newest post speaks loudest, the two before it stand next to it. */
export default function Posts({ posts }: { posts: ApiPost[] }) {
  if (!posts.length) return null
  return (
    <section className={`wrap ${s.section}`} id="blog" aria-labelledby="blog-title">
      <div className={s.head}>
        <h2 id="blog-title" className="heading">
          Latest from the blog
        </h2>
        <Link href="/blog" className="link tap">
          All blog posts
        </Link>
      </div>
      <ol className={s.list}>
        {posts.map((p, i) => (
          <li key={p.slug}>
            <h3 lang={isBangla(p.title) ? 'bn' : undefined}>
              <Link href={`/blog/${p.slug}`}>{shown(p.title)}</Link>
            </h3>
            <p className={s.when}>
              <time dateTime={postDate(p)}>{whole(formatDate(postDate(p)))}</time>
              {p.readTime && `, ${whole(p.readTime)}`}
            </p>
            {i === 0 && p.excerpt && (
              <p className={s.excerpt} lang={isBangla(p.excerpt) ? 'bn' : undefined}>
                {p.excerpt}
              </p>
            )}
          </li>
        ))}
      </ol>
    </section>
  )
}
