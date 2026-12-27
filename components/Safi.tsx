/**
 * Safi at the podium, cut out of the original photo. Encoded by hand, because
 * the image service makes this cutout five times heavier.
 */
export default function Safi({ sizes, first, alt }: { sizes: string; first?: boolean; alt?: string }) {
  return (
    <picture>
      <source
        type="image/avif"
        srcSet={[420, 640, 860, 1200, 1600].map((w) => `/photo/safi-podium-${w}.avif ${w}w`).join(', ')}
        sizes={sizes}
      />
      <img
        src="/photo/safi-podium-860.webp"
        srcSet="/photo/safi-podium-860.webp 860w, /photo/safi-podium-1600.webp 1600w"
        sizes={sizes}
        alt={alt ?? 'Sayed Safi in a checked shirt, smiling behind a laptop on a wooden podium'}
        width={1600}
        height={1846}
        loading={first ? undefined : 'lazy'}
        fetchPriority={first ? 'high' : undefined}
        decoding="async"
      />
    </picture>
  )
}
