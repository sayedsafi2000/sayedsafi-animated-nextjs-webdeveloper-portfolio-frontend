import type { MetadataRoute } from 'next'
import { paper } from '@/lib/theme'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Sayed Safi, full-stack web developer',
    short_name: 'Sayed Safi',
    description: 'Online stores, business websites and custom software by Sayed Safi in Sylhet, Bangladesh.',
    start_url: '/',
    display: 'standalone',
    background_color: paper.light,
    theme_color: paper.light,
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icons/maskable-shirt-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }
}
