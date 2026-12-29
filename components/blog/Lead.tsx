import Link from 'next/link'
import ArticlePicture from './ArticlePicture'
import type { ListedPost } from './PostList'
import Cloth from '@/components/Cloth'
import type { Check } from '@/lib/cloth'
import { shown } from '@/lib/text'
import type { Picture } from '@/lib/types'
import s from './Lead.module.css'

type Props = { post: ListedPost; picture?: Picture; check?: Check }

/** The newest post on the cloth of the project it is about, or on the shirt. */
export default function Lead({ post, picture, check }: Props) {
  const lang = post.bangla ? 'bn' : undefined
  return (
    <section className={`wrap ${s.lead}`} data-picture={picture ? '' : undefined} aria-label="Newest post">
      <Cloth check={check ?? 'shirt'} intro />
      <div className={s.card}>
        <h2 lang={lang}>
          <Link href={`/blog/${post.slug}`}>{shown(post.title)}</Link>
        </h2>
        {post.excerpt && <p lang={lang}>{post.excerpt}</p>}
        <p>
          <time dateTime={post.iso}>{post.date}</time>
          {post.readTime && `, ${post.readTime}`}
        </p>
      </div>
      {picture && (
        <div className={s.picture}>
          <ArticlePicture picture={picture} alt="" sizes="(min-width: 760px) 34vw, 92vw" eager />
        </div>
      )}
    </section>
  )
}
