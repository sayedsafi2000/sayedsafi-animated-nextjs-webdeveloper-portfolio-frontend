import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './fonts/stand-in.css'
import './globals.css'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import PageTracker from '@/components/PageTracker'
import { ThemeProvider } from '@/components/ThemeProvider'
import { home } from '@/lib/meta'
import { profile, SITE_URL } from '@/lib/profile'
import { siteGraph } from '@/lib/schema'
import { shareImages } from '@/lib/share'
import { wall } from '@/lib/theme'

/**
 * One typeface for the whole site: Anek Bangla (Ek Type, SIL Open Font License).
 * The Latin part carries every weight and width. The Bangla part is a lighter
 * cut in public/fonts that is only downloaded on pages that contain Bangla.
 */
const anek = localFont({
  src: './fonts/anek-latin.woff2',
  weight: '300 800',
  display: 'swap',
  variable: '--font-anek',
  adjustFontFallback: false, // see fonts/stand-in.css
  declarations: [{ prop: 'font-stretch', value: '75% 125%' }],
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: home.title,
    template: `%s | ${profile.name}`,
  },
  description: home.description,
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  publisher: profile.name,
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: profile.name,
    images: [shareImages.home],
  },
  twitter: { card: 'summary_large_image', creator: profile.xHandle, images: [shareImages.home] },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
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
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={anek.variable}>
      <head>
        {/* Scroll scenes only change the layout when JavaScript can drive them. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {/* Written here and not in `viewport`, so that a new page does not undo what the theme switch sets. */}
        <meta name="theme-color" media="(prefers-color-scheme: light)" content={wall.light} />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content={wall.dark} />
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
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
