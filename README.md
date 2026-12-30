# Sayed Safi, portfolio website

The code behind [sayedsafi.me](https://www.sayedsafi.me), the portfolio of Sayed Safi, full-stack web developer in Sylhet, Bangladesh.

It is a Next.js site with the pages Home, About, Projects, Services, Blog and Contact. Projects, blog posts, services, comments and ads come from a separate backend. Everything else is in this repository.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
npm start        # serves the build
```

The public content loads without any settings. Visitor tracking needs one, described in [ENV_SETUP.md](ENV_SETUP.md). The backend accepts comments and contact messages only from the live address, so those two do not work on localhost.

## Where to change things

| To change | Open |
| --- | --- |
| Name, contact details, jobs, education, skills, numbers, common questions | `lib/profile.ts` |
| The WhatsApp or CV button | `lib/profile.ts`: fill in `whatsapp` or `cv` and the button appears |
| Client reviews | `data/testimonials.ts`: `confirmed: true` shows a review on the services page |
| Projects, blog posts, the smaller services, ads | the admin of the backend |
| The text of a project page | `data/case-studies.ts` |
| A project's address, screenshots, or its "Demo" mark | `data/projects.ts` |
| The check a project lies on, and the cloth of the shirt and the kurta | `data/checks.ts` |
| The four large projects on the home page | `selectedSlugs` at the end of `data/projects.ts` |
| The other colours, type and spacing | `app/globals.css` |

Changes made in the admin show up on the site within about an hour.

### The look

Four rules keep the pages calm. Keep them when you add something.

- Words stand on plain paper. Cloth lies only behind a picture, like a mat in a frame.
- There are six sizes besides the text itself, `--name` to `--small` in `app/globals.css`, and two weights: 400 for text, 500 for headings, buttons and links.
- A line between two things is one pixel wide, like a thread.
- The cloth of a project is a little lighter than the colours written down for it. `WASH` in `data/checks.ts` says how much.

### A new project

A project that is added in the admin gets its page on its own, with the text and the picture from the admin. To give it the full treatment:

1. Save a screenshot, 1920 pixels wide, as `public/work/<name>.webp`, with smaller copies beside it: `<name>-480.avif`, `-800.avif`, `-1200.avif` and `-1920.avif`. A phone screenshot is optional: `<name>-phone.webp`, with `-phone-320.avif` and `-phone-640.avif`.
2. Make a share image, 1200 by 630 pixels: `public/share/projects/<name>.jpg`.
3. Add the project to `data/projects.ts`, its text to `data/case-studies.ts` and its cloth to `data/checks.ts`: take three or four colours from its design and say for how many threads each of them runs. A cloth has 160 threads. Without this step the project lies on a plain blue check.

A new blog post needs nothing. It shows its own picture when somebody shares the link, unless there is a `public/share/blog/<address>.jpg` and its title stands in `data/share.json`.

## How it is built

- Next.js 14 (App Router), React 18 and TypeScript
- CSS Modules, with the shared values in `app/globals.css`
- GSAP with ScrollTrigger for the scroll scenes, described in [ANIMATIONS.md](ANIMATIONS.md)
- Google Sans, one typeface for English and Bangla (SIL Open Font License, see `app/fonts/OFL.txt`)
- The cloths are not pictures: `lib/weave.ts` weaves them during the build from the colours in `data/checks.ts`, and `components/Cloth.tsx` puts them on the page

Pages are built on the server and refreshed every hour. If the backend cannot be reached during a build, the copies in `data/snapshot` are used.

## License

© 2025 Sayed Safi. All rights reserved.
