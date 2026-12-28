import Shot from '@/components/Shot'
import type { Picture } from '@/lib/types'
import s from './ArticlePicture.module.css'

type Props = { picture: Picture; alt: string; sizes: string; eager?: boolean }

/**
 * Fills its box. Stock photos are printed in the blue of the board, so they
 * belong to the page; screenshots and own pictures keep their colours.
 */
export default function ArticlePicture({ picture, alt, sizes, eager }: Props) {
  const stock = picture.src.includes('images.unsplash.com')
  return (
    <div className={stock ? `${s.fill} ${s.stock}` : s.fill}>
      <Shot picture={picture} alt={alt} sizes={sizes} fill eager={eager} priority={eager ? 'high' : undefined} />
    </div>
  )
}
