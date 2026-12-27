import type { CaseStudy } from '@/lib/types'

/**
 * The text of the project pages, written from each project's own description.
 * `source` is the length of that description. When the description is edited in
 * the admin the two no longer match, and the page shows the new description
 * until this file is updated too. The key is the project's id in the backend.
 */
export const caseStudies: Record<string, CaseStudy & { source: number }> = {
  // Musafir Store
  '69456d31aca4aecc1d0fbce8': {
    source: 176,
    what: 'An online store for a wholesale shop in South Africa.',
    story: [
      'Musafir is the biggest wholesale shop in South Africa. Its store keeps stock up to date in real time and shows prices in more than one currency.',
      'I work on it at Asad Snapper.',
    ],
    did: [],
    has: [
      'Real-time inventory management',
      'Prices in more than one currency',
      'MedusaJS commerce with a Next.js shop front',
      'Search, categories, brands and special offers',
    ],
    stack: ['Next.js', 'React', 'Node.js', 'Express', 'MongoDB', 'Redis', 'MedusaJS', 'TypeScript'],
  },

  // Pristine Press
  '69e3a355ea42dd7f2c8ac185': {
    source: 1745,
    what: 'A booking website for a laundry and dry cleaning company in Kuwait.',
    story: [
      'Pristine Press cleans for private customers and for businesses such as hotels and clinics. The goal was a clean, modern website where both groups can book a service without trouble.',
    ],
    did: [
      'Planned and built the whole website',
      'Designed the interface and built it in Elementor',
      'Set up the English and Arabic versions and managed the content',
      'Improved the on-page SEO and the loading speed',
    ],
    has: [
      'Everything in Arabic and English',
      'Separate sections for businesses and for private customers',
      'Service booking and a WhatsApp button for support',
      'A layout for phones, tablets and computers',
    ],
    stack: ['WordPress', 'Elementor Pro'],
  },

  // Meiselman Registry
  '69e3a407639e816f98244afc': {
    source: 2839,
    what: 'The digital archive of Jack Meiselman’s mid-century homes in Palm Springs, California.',
    story: [
      'The registry documents, verifies and celebrates the houses, and brings their owners together with people who can restore them.',
      'Every house has its own record with the year it was built, its size, its neighbourhood and its architect, so visitors can search the whole archive.',
    ],
    did: [
      'Built the property archive with custom post types and custom fields, so every listing can be searched',
      'Designed a quiet, minimal look that suits desert modernism',
      'Set up caching and image optimisation for the large architectural photos',
      'Organised the neighbourhood pages for people who search for Meiselman homes',
    ],
    has: [
      'A searchable directory of verified homes',
      'Neighbourhood pages and a directory of restoration experts',
      'A secure community portal for homeowners',
      'Filters by neighbourhood and by status, for sale or for rent',
      'A form where owners submit their home for checking',
      'Articles about upkeep and history',
    ],
    stack: ['WordPress', 'ACF Pro', 'Elementor Pro', 'WPForms', 'Rank Math'],
  },

  // Gym Pro
  '69e7d57c62ae91f6a5e00849': {
    source: 1006,
    what: 'Gym management software that keeps working without the internet.',
    story: [
      'Gym Pro takes over the manual work in small and medium-sized gyms. It works offline. As soon as there is a connection, the data is synchronised safely and backed up.',
    ],
    did: [],
    has: [
      'Members, subscriptions, attendance and payments',
      'A dashboard with roles for admins and staff',
      'Data syncs when the connection comes back',
      'Secure sign-in with NextAuth',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Supabase', 'PostgreSQL', 'NextAuth'],
    post: {
      slug: 'gym-pro-offline-gym-management-software-bangladesh',
      label: 'Read about Gym Pro on my blog, in Bangla',
    },
  },

  // CBECBD
  '69456d32aca4aecc1d0fbcf2': {
    source: 178,
    what: 'A marketplace where many vendors sell in one store.',
    story: [
      'CBECBD is one online store for many vendors. Customers shop and pay in the store, and vendors follow their orders and figures in a dashboard.',
    ],
    did: [],
    has: [
      'A dashboard for vendors',
      'Order management',
      'Payment integration',
      'Analytics',
      'Search, categories and a wishlist',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
  },

  // Sreemangal Tea Leaf
  '6ab8049d44b124e1bdae277a': {
    source: 2365,
    what: 'An online tea shop, entirely in Bangla.',
    story: [
      'Sreemangal Tea Leaf sells green and black tea from Choumohani, Madhabpur, in Habiganj. The goal was a fast shop for phones where a first-time visitor can order in under a minute, without an account.',
    ],
    did: [
      'Designed and built the shop, from an empty WordPress to launch',
      'Prepared all Bangla content, the product catalogue, the combos and the offers',
      'Set up payments, shipping, guest checkout and order emails in WooCommerce',
      'Redesigned the home page around the leaf-green brand colours and the logo',
      'Took care of SEO, social profiles and speed',
    ],
    has: [
      'A “buy now” button that goes straight to the checkout',
      'Cash on delivery across Bangladesh, bKash and Nagad',
      'Orders through WhatsApp',
      'A form to track an order',
      'A checkout that rejects incomplete details',
      'Answers about payment, delivery, returns and which tea to choose',
    ],
    stack: ['WordPress', 'WooCommerce', 'Elementor Pro', 'Fluent Forms', 'FluentSMTP', 'Rank Math'],
  },

  // Online Piano Lessons
  '69e34465fedcd414c0dd9f18': {
    source: 2373,
    what: 'A website for booking online piano lessons, made for a client in the United States.',
    story: [
      'Children, teenagers and adults of every level choose a piano teacher, pick a lesson package and book their lessons on the website. The lessons take place on Zoom.',
    ],
    did: [
      'Designed and developed the whole website, from the home page to the student panel',
      'Customised the theme, with dark branding and responsive Elementor sections',
      'Worked on a separate staging site before launch',
    ],
    has: [
      'A teacher directory with filters for music style and language',
      'Single lessons, 4 lessons with 5% off and 12 lessons with 10% off',
      'Booking step by step, with a trial lesson',
      'A login area where students manage their bookings',
      'Help with finding the right teacher',
      'A page where teachers apply',
      'Confirmation emails that include the Zoom link',
    ],
    stack: ['WordPress', 'Elementor'],
  },

  // Finders
  '69456d31aca4aecc1d0fbcec': {
    source: 181,
    what: 'A portfolio and showcase website for an art studio.',
    story: ['It was made with custom code for Art Lane Studio.'],
    did: [],
    has: ['Gallery management', 'Project displays', 'Ways for clients to get in touch'],
    stack: ['Next.js', 'React', 'Node.js', 'Express', 'MongoDB'],
  },

  // PixelsBee
  '69456d31aca4aecc1d0fbcef': {
    source: 163,
    what: 'A website for a creative digital agency.',
    story: ['A modern design with smooth animations and functions made for this project.'],
    did: [],
    has: ['A portfolio', 'The agency’s services', 'Client case studies'],
    stack: ['Next.js', 'React', 'Node.js', 'Express', 'MongoDB'],
  },

  // GOBangla Academy
  '69456d32aca4aecc1d0fbcf5': {
    source: 159,
    what: 'A learning platform for Bangla language and culture.',
    story: ['Learners take interactive lessons, see their progress and receive a certificate.'],
    did: [],
    has: ['Interactive lessons', 'Progress tracking', 'Community features', 'Certificates'],
    stack: ['WordPress', 'PHP', 'LMS'],
  },

  // Supreme Runners
  '69456d33aca4aecc1d0fbcf8': {
    source: 133,
    what: 'The website of a running club.',
    story: ['Runners find the next event, sign up as members and read the club’s blog.'],
    did: [],
    has: ['Event management', 'Member registration', 'A blog and a gallery', 'Tools that keep the community active'],
    stack: ['WordPress', 'PHP', 'a custom theme', 'WooCommerce'],
  },

  // Ragib Rabeya Degree College
  '69456d33aca4aecc1d0fbcfb': {
    source: 134,
    what: 'The website of a degree college.',
    story: ['Visitors find the courses, meet the teachers and apply for a place.'],
    did: [],
    has: ['Course information', 'An admission system', 'Faculty profiles', 'A student portal'],
    stack: ['WordPress', 'PHP'],
  },

  // Asad Snapper
  '69456d33aca4aecc1d0fbcfe': {
    source: 153,
    what: 'A business website with services, a portfolio and client reviews.',
    story: ['A modern website that presents the services and the work, and loads fast.'],
    did: [],
    has: ['Services', 'A portfolio', 'Client reviews'],
    stack: ['WordPress', 'PHP'],
  },

  // Learn With GoBangla
  '69456d33aca4aecc1d0fbd01': {
    source: 133,
    what: 'A website for learning Bangla.',
    story: ['Students follow their courses from their own dashboard.'],
    did: [],
    has: ['Course management', 'A student dashboard', 'Interactive learning'],
    stack: ['WordPress', 'PHP', 'LMS'],
  },

  // RoofingBox, demo
  '6ab806249b323df5f6688f56': {
    source: 2420,
    what: 'A roofing company website with a live cost calculator.',
    story: [
      'RoofingBox shows what a website for a roofing contractor in Austin, Texas can do. Everything on the page leads to one goal: the visitor asks for a free estimate.',
    ],
    did: [
      'Designed the whole look, in charcoal and gold with condensed headlines',
      'Built it with WordPress, Elementor Pro and a custom child theme',
      'Designed and coded the cost calculator and the stacking cards from scratch',
      'Set up the estimate form, tested every screen size and improved the speed',
    ],
    has: [
      'A calculator for size, material, pitch, stories and tear-off that shows a price range at once',
      'An estimate form and a call button on the first screen',
      'Services from repairs to storm damage and insurance claims',
      'A process in four steps and a row of reviews',
      'A banner for emergency leaks',
    ],
    stack: ['WordPress', 'Elementor Pro', 'JavaScript'],
  },

  // BuyingPea, demo
  '6ab805e29b323df5f6688f19': {
    source: 2277,
    what: 'A clothing store for ladies, gents and babies.',
    story: [
      'BuyingPea is a store template for clothing sellers in Bangladesh who take orders on Facebook and WhatsApp but have no website. It feels like a fashion shop, and the checkout takes 30 seconds without an account.',
    ],
    did: [
      'Created the concept, the logo, the colours and the type',
      'Built the WordPress and WooCommerce store with its products and content',
      'Wrote the responsive CSS, the header and footer templates and the “buy now” flow',
      'Set up payments, shipping zones, guest checkout and link previews',
    ],
    has: [
      'Three collections with sale prices',
      'A “buy now” button on every product',
      'Cash on delivery, bKash and Nagad',
      'Delivery prices for Dhaka and for the rest of the country',
      'A menu that stays in view, with a cart counter',
      'Pages for delivery, returns, privacy and terms',
    ],
    stack: ['WordPress', 'WooCommerce', 'Elementor', 'Slim SEO'],
  },

  // Modhu, demo
  '6ab805a544b124e1bdae27b8': {
    source: 2263,
    what: 'A Bangla store for honey and organic food.',
    story: [
      'Modhu is the second demo store for Bangladeshi sellers who work from a Facebook page. Buyers want to be sure that honey is pure, so the design starts with proof: lab tests, a money-back promise and a quick checkout without an account.',
    ],
    did: [
      'Created the branding, the art direction and the interface',
      'Built the WordPress and WooCommerce store with Bangla product texts',
      'Made the Elementor layouts and animations, tested on phone, tablet and computer',
      'Set up payments, delivery rules, guest checkout and emails',
    ],
    has: [
      'Three categories: honey, oils, seeds and nuts',
      'Cash on delivery, bKash and Nagad',
      'Free delivery over ৳1,500',
      'Best sellers, order steps and answers to common questions',
      'Links to Messenger, WhatsApp and Instagram',
    ],
    stack: ['WordPress', 'WooCommerce', 'Elementor Pro'],
  },

  // Ghorer Achar, demo
  '6ab8056244b124e1bdae27a4': {
    source: 2060,
    what: 'A Bangla shop for homemade pickles.',
    story: [
      'Ghorer Achar (ঘরের আচার) is the first demo for Bangladeshi sellers who run their business from a Facebook page. It shows them a real shop: products first, clear trust signs, a 30-second checkout and orders through WhatsApp.',
    ],
    did: [
      'Created the concept, the branding and the interface',
      'Built the WordPress and WooCommerce shop with Bangla texts and products',
      'Made the Elementor layouts and animations for phone, tablet and computer',
      'Set up payments, shipping, guest checkout and order emails',
    ],
    has: [
      'Three categories: mango pickles, fruit pickles, hot and special pickles',
      'Order in the shop or through WhatsApp',
      'Cash on delivery, bKash and Nagad',
      'Free delivery over ৳1,500',
      'A menu that stays in view, with a cart counter',
    ],
    stack: ['WordPress', 'WooCommerce', 'Elementor Pro'],
  },

  // GadgetBazar, demo
  '6ab8051644b124e1bdae2790': {
    source: 2235,
    what: 'A Bangla store for earbuds, speakers and smartwatches.',
    story: [
      'GadgetBazar is a demo for sellers who sell electronics on Facebook without a proper website. The brief was a modern, dark look that feels nothing like a typical WordPress template, and a checkout that takes under 30 seconds without an account.',
    ],
    did: [
      'Created the concept, the name, the logo, the dark colours and the interface',
      'Built the WordPress and WooCommerce store with products and Bangla content',
      'Made the responsive layout and the animations, and improved the speed',
      'Set up payments, shipping zones, guest checkout, emails, search and the 404 page',
    ],
    has: [
      'Five categories with more than 20 products',
      'A “buy now” button that goes straight to the checkout',
      'A combo offer for earbuds with a smartwatch',
      'Cash on delivery, bKash and Nagad',
      'Order steps, common questions and orders through WhatsApp',
    ],
    stack: ['WordPress', 'WooCommerce', 'Elementor Pro'],
  },
}
