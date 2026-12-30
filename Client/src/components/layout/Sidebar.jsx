import { NavLink } from 'react-router-dom'
import { Bell, Home, Settings, Sparkle } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const item = 'flex items-center gap-4 rounded-xl px-4 py-3 text-[1.05rem] font-medium'

export default function Sidebar() {
  const { user } = useAuth()
  if (!user) return null
  return (
    <aside className="flex shrink-0 flex-col border-r border-lilac bg-mist px-6 py-4 md:sticky md:top-0 md:h-screen md:w-59 md:py-12">
      <div className="flex items-center gap-3 text-[1.45rem] font-bold">BriefReady</div>
      <nav className="mt-4 flex gap-2 md:mt-11 md:flex-col">
        <NavLink to={`/${user.role}`} className={`${item} bg-lilac`}><Home className="size-6 fill-current" />Projects</NavLink>
        <button className={item}><span className="relative"><Bell className="size-6" /><i className="absolute -top-1 right-0 size-2.5 rounded-full bg-red-500" /></span><span className="hidden sm:inline">Notifications</span></button>
        <button className={item}><Settings className="size-6" /><span className="hidden sm:inline">Settings</span></button>
      </nav>
      <div className="mt-auto hidden pb-20 text-center md:block">
        <div className="text-7xl" aria-hidden><img src="/logo.png"></img></div>
        <p className="mx-auto mt-3 max-w-36 text-base">Hello there!</p>
      </div>
    </aside>
  )
}
