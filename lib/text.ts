export const isBangla = (text: string) => /[\u0980-\u09FF]/.test(text)

/** Titles as shown on the page: a line never starts with the "|" that some of them contain. */
export const shown = (title: string) => title.replace(/ \|/g, '\u00a0|')

const fmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Dhaka' })

export const formatDate = (iso: string) => {
  const d = new Date(iso)
  return Number.isNaN(d.getTime()) ? '' : fmt.format(d)
}

/** Keeps short facts such as "12 min read" or "21 April 2026" on one line. */
export const whole = (text: string) => text.replace(/ /g, '\u00a0')
