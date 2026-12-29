/** Pages that open with Bangla text ask for the Bangla letters right away, so the text doesn't jump later. */
export default function BanglaFont() {
  return <link rel="preload" as="font" type="font/woff2" href="/fonts/google-sans-bangla.woff2" crossOrigin="anonymous" />
}
