import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Ads from '@/components/blog/Ads'
import ArticlePicture from '@/components/blog/ArticlePicture'
import BanglaFont from '@/components/blog/BanglaFont'
import Comments from '@/components/blog/Comments'
import Contents from '@/components/blog/Contents'
import CountView from '@/components/blog/CountView'
import PostRows from '@/components/blog/PostRows'
import Share from '@/components/blog/Share'
import Cloth from '@/components/Cloth'
import JsonLd from '@/components/JsonLd'
import LoadMotion from '@/components/motion/LoadMotion'
import Shot from '@/components/Shot'
import Closing from '@/components/site/Closing'
import { readArticle } from '@/lib/article'
import { getAds, getArticle, getComments, getPosts, getProjects, postDate } from '@/lib/content'
import { projectHref } from '@/lib/links'
import { pageMeta } from '@/lib/meta'
import { listed, pictureOf, projectOf } from '@/lib/posts'
import { portrait, profile } from '@/lib/profile'
import { articleData, breadcrumbs } from '@/lib/schema'
import { postShare } from '@/lib/share'
import { isBangla, shown } from '@/lib/text'
import s from './article.module.css'

export const revalidate = 3600

type Props = { params: { slug: string } }

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getArticle(params.slug)
  if (!post) return { title: 'Article not found', robots: { index: false } }
  const title = post.seoTitle || post.title
  const description = post.metaDescription || post.excerpt || post.title
  const image = await postShare(post, await pictureOf(post, projectOf(post.slug, await getProjects())))
  const base = pageMeta({ title, description, path: `/blog/${post.slug}`, type: 'article', image })
  return {
    ...base,
    alternates: { canonical: post.canonicalUrl || `/blog/${post.slug}` },
    keywords: post.tags,
    robots: { index: post.robots?.index !== false, follow: post.robots?.follow !== false },
    openGraph: {
      ...base.openGraph,
      type: 'article',
      title: post.ogTitle || title,
      description: post.ogDescription || description,
      publishedTime: postDate(post),
      authors: [profile.name],
      tags: post.tags,
    },
    twitter: { ...base.twitter, title: post.ogTitle || title, description: post.ogDescription || description },
  }
}

export default async function ArticlePage({ params }: Props) {
  const post = await getArticle(params.slug)
  if (!post) notFound()

  const [posts, projects, ads, talk] = await Promise.all([getPosts(), getProjects(), getAds(), getComments(post.slug)])
  const project = projectOf(post.slug, projects)
  const picture = await pictureOf(post, project)
  const text = readArticle(post.content)
  const { bangla, date, iso } = listed(post)
  const lang = bangla ? 'bn' : undefined
  const comments = Math.max(post.commentsCount ?? 0, talk.comments.length)
  // Posts on the same topic first, then the newest.
  const more = posts
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, 3)
    .map(listed)

  return (
    <>
      <main id="main">
        <article className={s.article}>
          <header className={`wrap ${s.head}`} data-picture={picture ? '' : undefined}>
            <div className={s.words}>
              <Link href="/blog" className="link tap">
                All blog posts
              </Link>
              <h1 lang={lang}>{shown(post.title)}</h1>
              {post.excerpt && (
                <p className={s.excerpt} lang={isBangla(post.excerpt) ? 'bn' : undefined}>
                  {post.excerpt}
                </p>
              )}
              <p className={s.meta}>
                <time dateTime={iso}>{date}</time>
                {post.readTime && <span>{post.readTime}</span>}
                {post.category && <span>{post.category}</span>}
                {Boolean(post.ratingsCount) && (
                  <span>
                    Rated {post.ratingsAverage} of 5 by {post.ratingsCount}{' '}
                    {post.ratingsCount === 1 ? 'reader' : 'readers'}
                  </span>
                )}
                {comments > 0 && (
                  <a href="#comments" className="link tap">
                    {comments === 1 ? '1 comment' : `${comments} comments`}
                  </a>
                )}
                <Share title={post.title} />
              </p>
            </div>
            {picture && (
              <div className={s.picture} data-cloth-of={project ? '' : undefined}>
                {project && <Cloth check={project.check} intro />}
                <div className={project ? s.onCloth : undefined}>
                  <ArticlePicture
                    picture={picture}
                    alt={post.imageAlt || ''}
                    sizes="(min-width: 1000px) 38vw, 100vw"
                    eager
                  />
                </div>
              </div>
            )}
          </header>

          <div className={s.strip} aria-hidden="true" />

          <div className={`wrap ${s.body}`}>
            {text.parts.length > 2 ? <Contents parts={text.parts} label="In this article" /> : <div />}
            <div>
              <div className={s.text} lang={lang} dangerouslySetInnerHTML={{ __html: text.html }} />

              {project && (
                <aside className={s.project} aria-label={`About ${project.name}`}>
                  <Cloth check={project.check} />
                  <span className={s.thumb}>
                    <Shot picture={project.phone ?? project.shot} alt="" fill sizes="112px" />
                  </span>
                  <div>
                    <p lang={lang}>{bangla ? `${project.name}-এর demo দেখতে চান?` : `Want to see ${project.name}?`}</p>
                    <p className={s.actions} lang={lang}>
                      <Link href="/contact" className="btn">
                        {bangla ? 'যোগাযোগ করুন' : 'Contact me'}
                      </Link>
                      <Link href={projectHref(project)} className="link tap">
                        {bangla ? 'প্রজেক্টটি দেখুন' : 'See the project'}
                      </Link>
                    </p>
                  </div>
                </aside>
              )}

              <footer className={s.author}>
                <span className={s.face}>
                  <Shot picture={portrait} alt="" fill sizes="80px" />
                </span>
                <p>
                  Written by{' '}
                  <Link href="/about" className="link">
                    {post.author?.name || profile.name}
                  </Link>
                  <span>{post.author?.bio || profile.role}</span>
                </p>
              </footer>
              {Boolean(post.tags?.length) && <p className={s.tags}>Tags: {post.tags?.join(', ')}</p>}
            </div>
          </div>
        </article>

        {ads.length > 0 && (
          <div className={s.ads}>
            <Ads ads={ads} />
          </div>
        )}

        <Comments
          slug={post.slug}
          initial={talk.comments}
          total={comments}
          pages={talk.pages}
          allowed={post.allowComments !== false}
        />

        {more.length > 0 && (
          <section className={s.more} aria-labelledby="more-title">
            <h2 id="more-title" className="wrap heading">
              Read next
            </h2>
            <PostRows posts={more} level="h3" />
          </section>
        )}

        <div className={s.end}>
          <Closing title="Want to work with me?" />
        </div>
      </main>
      <LoadMotion scene="page" />
      {bangla && <BanglaFont />}
      <CountView slug={post.slug} />
      <JsonLd data={articleData(post, { words: text.words, comments, image: picture?.src ?? (await postShare(post)).url, lang: lang ?? 'en' })} />
      <JsonLd
        data={breadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
    </>
  )
}
