import type { ReactNode } from 'react'
import Cloth from '@/components/Cloth'
import s from './Unfinished.module.css'

/** For pages that cannot be shown: the threads hang on the loom, but the cloth is not woven to the end. */
export default function Unfinished({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main id="main" className={s.page}>
      <div className={s.words}>
        <h1 className="display">{title}</h1>
        {children}
      </div>
      <div className={s.loom}>
        <Cloth check="shirt" intro />
      </div>
    </main>
  )
}
