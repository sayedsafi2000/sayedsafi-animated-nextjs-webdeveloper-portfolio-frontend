import Link from 'next/link'
import { postDate } from '@/lib/content'
import { formatDate, isBangla, shown } from '@/lib/text'
import type { ApiPost } from '@/lib/types'
import s from './Posts.module.css'

/** The newest post speaks loudest, the two before it stand next to it. */
export default function Posts({ posts }: { posts: ApiPost[] }) {
  if (!posts.length) return null
  return (
    <section className={s.section} id="blog" aria-labelledby="blog-title">
      <h2 id="blog-title" className={`heading ${s.heading}`}>
        Latest from the blog
      </h2>
      <ol className={s.list}>
        {posts.map((p, i) => {
          const lang = isBangla(p.title) ? 'bn' : undefined
          return (
            <li key={p.slug}>
              <h3 lang={lang}>
                <Link href={`/blog/${p.slug}`}>{shown(p.title)}</Link>
              </h3>
              {i === 0 && p.excerpt && (
                <p className={s.excerpt} lang={isBangla(p.excerpt) ? 'bn' : undefined}>
                  {p.excerpt}
                </p>
              )}
              <p className={s.meta}>
                <time dateTime={postDate(p)}>{formatDate(postDate(p))}</time>
                {p.readTime && <span>{p.readTime}</span>}
              </p>
            </li>
          )
        })}
      </ol>
      <Link href="/blog" className={`link tap ${s.all}`}>
        All blog posts
      </Link>
    </section>
  )
}
