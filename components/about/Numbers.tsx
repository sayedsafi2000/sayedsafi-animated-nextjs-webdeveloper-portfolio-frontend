import { profile } from '@/lib/profile'

const { years, projects, clients, repositories, stars } = profile.numbers

/** One sentence with all the numbers, so none of them stands alone without its meaning. */
export default function Numbers() {
  return (
    <>
      <b>{years} years</b> of experience, <b>{projects} projects</b> and <b>{clients} happy clients</b> so far. On
      GitHub: <b>{repositories} repositories</b> and <b>{stars} stars</b>.
    </>
  )
}
