import Link from 'next/link'
import ArticlePicture from './ArticlePicture'
import type { ListedPost } from './PostList'
import { shown } from '@/lib/text'
import type { Picture } from '@/lib/types'
import s from './Lead.module.css'

/** The newest post: its title on the blue board, its picture on the next board of the rail. */
export default function Lead({ post, picture }: { post: ListedPost; picture?: Picture }) {
  const lang = post.bangla ? 'bn' : undefined
  return (
    <section className={s.rail} data-picture={picture ? '' : undefined} aria-label="Newest post">
      <div className={s.board}>
        <h2 lang={lang}>
          <Link href={`/blog/${post.slug}`}>{shown(post.title)}</Link>
        </h2>
        {post.excerpt && <p lang={lang}>{post.excerpt}</p>}
        <p className={s.meta}>
          <time dateTime={post.iso}>{post.date}</time>
          {post.readTime && <span>{post.readTime}</span>}
        </p>
      </div>
      {picture && (
        <div className={s.picture}>
          <ArticlePicture picture={picture} alt="" sizes="(min-width: 640px) 36vw, 100vw" eager />
        </div>
      )}
    </section>
  )
}
