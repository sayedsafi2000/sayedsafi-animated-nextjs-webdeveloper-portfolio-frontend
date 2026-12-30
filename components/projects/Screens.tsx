import Shot from '@/components/Shot'
import type { Project } from '@/lib/content'
import s from './Screens.module.css'

type Props = {
  project: Pick<Project, 'name' | 'shot' | 'phone'>
  /** Width of the computer screen on the page. */
  sizes: string
  eager?: boolean
  /** The name stands right beside the pictures, so they need no words of their own. */
  quiet?: boolean
}

/** The computer screen of a project with its phone screen standing in front of it. */
export default function Screens({ project: { name, shot, phone }, sizes, eager, quiet }: Props) {
  const upright = shot.width < shot.height
  return (
    <div className={`${s.screens} ${upright ? s.upright : ''}`}>
      <Shot
        picture={shot}
        alt={quiet ? '' : `The ${name} home screen on a computer`}
        sizes={upright ? '422px' : sizes}
        eager={eager}
        priority={eager ? 'high' : undefined}
      />
      {phone && (
        <div className={s.phone} data-phone>
          <Shot picture={phone} alt={quiet ? '' : `${name} on a phone`} sizes="(min-width: 760px) 9rem, 22vw" eager={eager} />
        </div>
      )}
    </div>
  )
}
