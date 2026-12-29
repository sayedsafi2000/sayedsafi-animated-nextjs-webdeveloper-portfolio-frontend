/**
 * Safi behind his laptop, cut out of the original photo. Encoded by hand, because
 * the image service makes this cutout five times heavier.
 */
export default function Safi({ sizes, first, alt }: { sizes: string; first?: boolean; alt?: string }) {
  return (
    <picture>
      <source
        type="image/avif"
        srcSet={[480, 760, 1080, 1510].map((w) => `/photo/safi-laptop-${w}.avif ${w}w`).join(', ')}
        sizes={sizes}
      />
      <img
        src="/photo/safi-laptop-760.webp"
        srcSet="/photo/safi-laptop-760.webp 760w, /photo/safi-laptop-1510.webp 1510w"
        sizes={sizes}
        alt={alt ?? 'Sayed Safi in a blue and white checked shirt, smiling behind a laptop'}
        width={1510}
        height={1388}
        loading={first ? undefined : 'lazy'}
        fetchPriority={first ? 'high' : undefined}
        decoding="async"
      />
    </picture>
  )
}
