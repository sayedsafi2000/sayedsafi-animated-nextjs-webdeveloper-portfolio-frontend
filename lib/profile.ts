import type { Picture } from '@/lib/types'

/**
 * Every personal fact on the site comes from this file.
 * Change it here and it changes everywhere.
 */

export const SITE_URL = 'https://www.sayedsafi.me'

export const portrait: Picture = {
  src: '/photo/safi-portrait.webp',
  width: 1400,
  height: 1620,
  widths: [480, 800, 1400],
}

export const profile = {
  name: 'Sayed Safi',
  fullName: 'Sayed MD Safiuddin Safi',
  role: 'Full-stack web developer',
  jobTitle: 'Full-Stack Web Developer',
  pitch: 'I build online stores, business websites and custom software.',
  city: 'Sylhet',
  country: 'Bangladesh',
  address: 'Boteshwor, Sylhet, Bangladesh',
  postalCode: '3100',
  email: 'sayedmdsafiuddin@gmail.com',
  languages: ['Bengali', 'English'],
  numbers: { years: '5+', projects: '50+', clients: '30+', repositories: '57', stars: '26' },

  /** Digits only, with country code, for example 8801XXXXXXXXX. The WhatsApp button shows up once this is filled in. */
  whatsapp: '',
  /** Path of a PDF in /public, for example /sayed-safi-cv.pdf. The CV button shows up once this is filled in. */
  cv: '',

  social: [
    { label: 'GitHub', href: 'https://github.com/sayedsafi2000' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sayed-safi/' },
    { label: 'Facebook', href: 'https://www.facebook.com/sayedsafiii' },
    { label: 'Instagram', href: 'https://www.instagram.com/sayedsafiii/' },
  ],
  xHandle: '@sayedsafiii',
} as const

export const whatsappLink = profile.whatsapp ? `https://wa.me/${profile.whatsapp}` : ''

/** `from` and `to` are calendar years. `to: null` means it is still going on. */
export type Stint = {
  title: string
  place: string
  from: number
  to: number | null
  text: string
}

export const experience: Stint[] = [
  {
    title: 'Full Stack Web Developer',
    place: 'Webcoronet IT, Sylhet',
    from: 2024,
    to: null,
    text: 'Building scalable web applications using modern technologies.',
  },
  {
    title: 'WordPress Developer',
    place: 'GoBangla Solution',
    from: 2023,
    to: null,
    text: 'Working as a full stack web developer, building scalable web applications using modern technologies.',
  },
  {
    title: 'Frontend Web Developer',
    place: 'Opstel IT, Sylhet',
    from: 2023,
    to: 2023,
    text: 'Built responsive and interactive user interfaces for various clients using React and Next.js.',
  },
  {
    title: 'Network Engineer',
    place: 'CSL IT, Dhaka',
    from: 2022,
    to: 2022,
    text: 'Managed network infrastructure and provided technical support for enterprise clients.',
  },
]

export const education: Stint[] = [
  {
    title: 'Bachelor of Computer Science & Engineering',
    place: 'Metropolitan University, Sylhet',
    from: 2022,
    to: null,
    text: 'Pursuing a degree in Computer Science and Engineering.',
  },
  {
    title: 'Diploma in Computer Science and Technology',
    place: 'Moulvibazar Polytechnic Institute',
    from: 2018,
    to: 2022,
    text: 'Completed a diploma in Computer Science and Technology.',
  },
  {
    title: 'Science background',
    place: 'B.T.R.I High School',
    from: 2017,
    to: 2018,
    text: 'Completed higher secondary education with a science background.',
  },
]

export const years = (s: Stint) =>
  s.to === null ? `${s.from} to present` : s.to === s.from ? `${s.from}` : `${s.from} to ${s.to}`

/** The six main skills. `match` lists the project tags that prove the skill. */
export const mainSkills = [
  { name: 'WordPress', match: ['wordpress', 'wordpress developer portfolio', 'custom wordpress solutions'] },
  { name: 'React', match: ['react'] },
  { name: 'Node.js', match: ['node.js'] },
  { name: 'MongoDB', match: ['mongodb'] },
  { name: 'Next.js', match: ['next.js'] },
  { name: 'MedusaJS', match: ['medusajs'] },
] as const

export const moreSkills = [
  'JavaScript',
  'TypeScript',
  'Express.js',
  'MySQL',
  'Tailwind CSS',
  'HTML5',
  'CSS3',
  'RESTful APIs',
  'GraphQL',
  'Git',
  'Docker',
  'AWS',
] as const

export type ServiceArea = {
  id: string
  name: string
  text: string
  examples: string[]
  /** What it includes: a service in the backend whose points are shown, or a list written here. */
  includes: { from: string } | string[]
}

/** The three things clients hire for most. `examples` are project slugs. */
export const mainServices: ServiceArea[] = [
  {
    id: 'online-stores',
    name: 'Online stores',
    text: 'E-commerce with WooCommerce, MedusaJS or a custom MERN stack, from the product catalogue to the checkout.',
    examples: ['musafir-store', 'cbecbd', 'sreemangal-tea-leaf'],
    // every point is part of a store on the projects page
    includes: [
      'Product catalogue and search',
      'Checkout without an account',
      'Cash on delivery, bKash and Nagad',
      'Payment integration and order management',
      'Real-time stock and more than one currency',
      'Dashboards for vendors',
    ],
  },
  {
    id: 'business-websites',
    name: 'Business websites',
    text: 'Custom WordPress development, theme customization and plugin development for dynamic, content-rich websites.',
    examples: ['pristine-press', 'meiselman-registry', 'ragib-rabeya-degree-college'],
    includes: { from: 'WordPress Development' },
  },
  {
    id: 'custom-software',
    name: 'Custom software',
    text: 'Full-stack development with MongoDB, Express, React and Node.js for scalable, modern web applications.',
    examples: ['gym-pro'],
    includes: { from: 'MERN Stack Development' },
  },
]

/** Titles of the smaller services, in the order they are shown. The texts come from the backend. */
export const smallServices = ['SEO Services', 'Graphic Design', 'Content Writing', 'Digital Marketing']

/** Shown on the services page and sent to search engines. */
export const questions = [
  {
    q: 'What do you offer?',
    a: 'Full-stack web development: MERN stack, Next.js, React, WordPress and MedusaJS development, and e-commerce solutions.',
  },
  {
    q: 'What is the MERN stack?',
    a: 'Four JavaScript tools that work together: MongoDB for the data, Express.js and Node.js on the server, and React in the browser. It suits fast, modern web applications that need to grow.',
  },
  {
    q: 'Do you build WordPress websites?',
    a: 'Yes. I build WordPress websites, customise themes and develop plugins.',
  },
  {
    q: 'What does a project cost?',
    a: 'There is no fixed price list. Every project gets its own price, so write a few lines about what you need.',
  },
]
