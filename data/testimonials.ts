/**
 * Client reviews. They stay hidden until Safi confirms that a review is real:
 * set `confirmed: true` and it appears on the services page.
 */
export type Testimonial = { name: string; role: string; words: string; confirmed: boolean }

export const testimonials: Testimonial[] = [
  {
    name: 'Ahmed Rahman',
    role: 'CEO, CBECBD',
    words:
      'Working with Sayed Safi on our multivendor e-commerce platform was exceptional. His deep understanding of MERN stack and ability to handle complex features like payment integration and vendor management made our project a huge success. Highly professional and reliable!',
    confirmed: false,
  },
  {
    name: 'Fatima Khan',
    role: 'Director, Webcoronet IT',
    words:
      'Sayed worked with us as a Full Stack Developer and delivered outstanding results. His technical expertise in React, Node.js, and MongoDB helped us complete multiple client projects successfully. He\'s a valuable asset to any development team.',
    confirmed: false,
  },
  {
    name: 'Mohammad Ali',
    role: 'Founder, GOBangla Academy',
    words:
      'The educational platform Sayed built for us exceeded all expectations. It\'s fast, responsive, and beautifully designed with excellent user experience. His communication throughout the project was excellent, and he always delivered on time.',
    confirmed: false,
  },
]
