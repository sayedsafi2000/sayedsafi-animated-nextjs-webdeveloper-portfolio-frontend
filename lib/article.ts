import sanitize from 'sanitize-html'

export type Part = { id: string; text: string }
export type ArticleText = { html: string; parts: Part[]; words: number }

const entities: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", '#x27': "'", nbsp: ' ' }

const plain = (html: string) =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&(amp|lt|gt|quot|#39|#x27|nbsp);/g, (_, name: string) => entities[name])
    .replace(/\s+/g, ' ')
    .trim()

/**
 * Makes the text from the editor safe to show, gives every heading an address
 * and lists the main parts. Colours and fonts from the editor are left out, so
 * an article is readable with the lights on and off.
 */
export function readArticle(content = ''): ArticleText {
  const safe = sanitize(content, {
    allowedTags: [
      ...['p', 'br', 'hr', 'strong', 'b', 'em', 'i', 'u', 's', 'sub', 'sup', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li'],
      ...['blockquote', 'a', 'img', 'code', 'pre', 'span', 'div', 'table', 'thead', 'tbody', 'tr', 'th', 'td'],
    ],
    allowedAttributes: {
      a: ['href', 'target', 'rel'],
      img: ['src', 'alt', 'width', 'height', 'loading'],
      li: ['data-list'],
      th: ['colspan', 'rowspan'],
      td: ['colspan', 'rowspan'],
    },
    allowedClasses: { '*': ['ql-align-*', 'ql-indent-*', 'ql-direction-*', 'ql-size-*', 'ql-font-monospace', 'ql-syntax'] },
    allowedSchemes: ['http', 'https', 'mailto', 'tel'],
    transformTags: {
      // The title is the only first-level heading on the page.
      h1: 'h2',
      a: (tagName, attribs) => {
        const link: Record<string, string> = { href: attribs.href ?? '' }
        const elsewhere = /^https?:\/\/(?!(www\.)?sayedsafi\.me)/.test(link.href)
        return { tagName, attribs: elsewhere ? { ...link, target: '_blank', rel: 'noopener' } : link }
      },
      img: (tagName, attribs) => ({ tagName, attribs: { ...attribs, alt: attribs.alt ?? '', loading: 'lazy' } }),
    },
    // Empty paragraphs from the editor only add holes.
    exclusiveFilter: (frame) => frame.tag === 'p' && !frame.text.trim() && !frame.mediaChildren.length,
  })

  const parts: Part[] = []
  let n = 0
  const html = safe.replace(/<h([2-4])([^>]*)>([\s\S]*?)<\/h\1>/g, (_, level: string, attrs: string, inner: string) => {
    n += 1
    const id = `part-${n}`
    if (level === '2') parts.push({ id, text: plain(inner) })
    return `<h${level}${attrs} id="${id}">${inner}</h${level}>`
  })

  return { html, parts, words: plain(safe).split(' ').filter(Boolean).length }
}
