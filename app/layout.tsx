import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './legacy.css'
import './globals.css'
import PageTracker from '@/components/PageTracker'
import { ThemeProvider } from '@/components/ThemeProvider'
import { profile, SITE_URL } from '@/lib/profile'
import { siteGraph } from '@/lib/schema'

/**
 * One typeface for the whole site: Anek Bangla (Ek Type, SIL Open Font License).
 * The Latin part carries every weight and width. The Bangla part is a lighter
 * cut that is only downloaded on pages that contain Bangla text.
 */
const anek = localFont({
  src: './fonts/anek-latin.woff2',
  weight: '300 800',
  display: 'swap',
  variable: '--font-anek',
  adjustFontFallback: 'Arial',
  declarations: [{ prop: 'font-stretch', value: '75% 125%' }],
})

const anekBangla = localFont({
  src: './fonts/anek-bangla.woff2',
  weight: '400 700',
  display: 'swap',
  variable: '--font-anek-bangla',
  preload: false,
  adjustFontFallback: false,
  declarations: [
    { prop: 'unicode-range', value: 'U+0951-0952, U+0964-0965, U+0980-09FE, U+1CD0-1CFA, U+200C-200D, U+25CC, U+A8F1' },
  ],
})

const description =
  'Full-stack web developer from Sylhet, Bangladesh. Online stores, business websites and custom software with Next.js, React, Node.js, MedusaJS, MongoDB and WordPress.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Sayed Safi, full-stack web developer in Sylhet, Bangladesh',
    template: '%s | Sayed Safi',
  },
  description,
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  publisher: profile.name,
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: profile.name,
  },
  twitter: { card: 'summary_large_image', creator: profile.xHandle },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  icons: { icon: '/logo-mark.png', apple: '/logo-mark.png' },
  other: {
    'geo.region': 'BD-60',
    'geo.placename': 'Sylhet',
    'geo.position': '24.8949;91.8687',
    ICBM: '24.8949, 91.8687',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#dddce2' },
    { media: '(prefers-color-scheme: dark)', color: '#231a11' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${anek.variable} ${anekBangla.variable}`}>
      <head>
        {/* Scroll scenes only change the layout when JavaScript can drive them. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <link rel="alternate" type="application/rss+xml" title="Sayed Safi blog" href="/feed.xml" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteGraph) }} />
        <script src="https://analytics.ahrefs.com/analytics.js" data-key="K7uMqN9r0BicLjObVByuXA" async></script>
      </head>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <PageTracker />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
