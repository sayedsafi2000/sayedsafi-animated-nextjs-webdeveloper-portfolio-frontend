import Link from 'next/link'
import type { ListedPost } from './PostList'
import { shown } from '@/lib/text'
import s from './PostRows.module.css'

/** Posts as wide rows, coloured in turn like the rows of a cloth. */
export default function PostRows({ posts, level: Title = 'h2' }: { posts: ListedPost[]; level?: 'h2' | 'h3' }) {
  return (
    <ol className={s.rows}>
      {posts.map((p) => {
        const lang = p.bangla ? 'bn' : undefined
        return (
          <li key={p.slug} className="wrap">
            <Title lang={lang}>
              <Link href={`/blog/${p.slug}`}>{shown(p.title)}</Link>
            </Title>
            <div>
              {p.excerpt && <p lang={lang}>{p.excerpt}</p>}
              <p className={s.meta}>
                {p.topic && `${p.topic}, `}
                <time dateTime={p.iso}>{p.date}</time>
                {p.readTime && `, ${p.readTime}`}
              </p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
