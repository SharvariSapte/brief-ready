import { Link } from 'react-router-dom'
import { ArrowLeft, Clock } from 'lucide-react'
import Stepper from './Stepper'

export default function PageShell({ title, subtitle, headerAction, steps, current, aside, updatedAt, actions, error, children }) {
  return (
    <>
      <div className="flex-1 px-5 pt-10 pb-5 md:px-11">
        <Link to="/" className="flex w-fit items-center gap-4 text-base font-medium"><ArrowLeft className="size-5" />Back to Projects</Link>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-3">
          <div><h1 className="text-[2rem] leading-tight font-bold">{title}</h1><p className="mt-2 text-[1.05rem]">{subtitle}</p></div>
          {headerAction}
        </div>
        <Stepper steps={steps} current={current} />
        {error && <p role="alert" className="mb-3 text-red-700">{error}</p>}
        <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_17rem]">
          <div className="space-y-5">{children}</div>
          <aside className="space-y-4">{aside}</aside>
        </div>
      </div>
      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-lilac px-5 py-4 md:px-11">
        <span className="flex items-center gap-3"><Clock className="size-5" />Last updated: {updatedAt}</span>
        <div className="flex flex-wrap gap-4">{actions}</div>
      </footer>
    </>
  )
}
