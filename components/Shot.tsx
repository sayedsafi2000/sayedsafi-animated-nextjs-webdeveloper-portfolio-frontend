import Image from 'next/image'
import type { Picture } from '@/lib/types'
import s from './Shot.module.css'

type Props = {
  picture: Picture
  alt: string
  sizes: string
  /** Cover the nearest positioned parent instead of keeping its own size. */
  fill?: boolean
  eager?: boolean
  priority?: 'high' | 'low'
}

/**
 * A picture from public/ that was encoded once in several AVIF widths:
 * `/work/name.webp` with `widths: [480, 800]` has `/work/name-480.avif` and
 * `/work/name-800.avif` beside it. Nobody waits for an image service on the
 * first visit. Pictures without `widths` come from the backend and go through
 * the normal Next.js image service.
 */
export default function Shot({ picture, alt, sizes, fill, eager, priority }: Props) {
  const { src, width, height, widths } = picture
  const loading = eager ? 'eager' : 'lazy'

  if (!widths?.length) {
    const box = fill ? { fill: true } : { width, height }
    return <Image src={src} alt={alt} sizes={sizes} loading={loading} fetchPriority={priority} {...box} />
  }

  const file = src.replace(/\.\w+$/, '')
  return (
    <picture className={s.shot}>
      <source type="image/avif" srcSet={widths.map((w) => `${file}-${w}.avif ${w}w`).join(', ')} sizes={sizes} />
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding="async"
        fetchPriority={priority}
        className={fill ? s.fill : undefined}
      />
    </picture>
  )
}
