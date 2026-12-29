import type { Metadata } from 'next'
import Ads from '@/components/blog/Ads'
import BanglaFont from '@/components/blog/BanglaFont'
import Lead from '@/components/blog/Lead'
import PostList from '@/components/blog/PostList'
import JsonLd from '@/components/JsonLd'
import LoadMotion from '@/components/motion/LoadMotion'
import Closing from '@/components/site/Closing'
import { getAds, getPosts, getProjects } from '@/lib/content'
import { pageMeta } from '@/lib/meta'
import { listed, pictureOf, projectOf } from '@/lib/posts'
import { blogList, breadcrumbs } from '@/lib/schema'
import { shareImages } from '@/lib/share'
import s from './blog.module.css'

export const revalidate = 3600

export const metadata: Metadata = pageMeta({
  title: 'Blog about software, AI and online security',
  description:
    'Articles by Sayed Safi in English and Bangla: gym management software, AI, ChatGPT, phishing, zero trust security, robots and drones.',
  path: '/blog',
  image: shareImages.blog,
})

export default async function BlogPage() {
  const [posts, projects, ads] = await Promise.all([getPosts(), getProjects(), getAds()])
  const newest = posts[0]
  const project = newest && projectOf(newest.slug, projects)
  const picture = newest && (await pictureOf(newest, project))

  return (
    <>
      <main id="main">
        <div className={`wrap ${s.intro}`}>
          <h1 className="display">Blog</h1>
          <p>I write about software, artificial intelligence and online security, in English and Bangla.</p>
        </div>
        <PostList posts={posts.map(listed)}>{newest && <Lead post={listed(newest)} picture={picture} check={project?.check} />}</PostList>
        {ads.length > 0 && (
          <div className={s.ads}>
            <Ads ads={ads} />
          </div>
        )}
        <div className={s.end}>
          <Closing title="Want to work with me?" />
        </div>
      </main>
      <LoadMotion scene="page" />
      {newest && listed(newest).bangla && <BanglaFont />}
      <JsonLd data={blogList(posts)} />
      <JsonLd data={breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }])} />
    </>
  )
}
