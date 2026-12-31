import { ChevronDown, LogOut } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

export default function UserMenu() {
  const { user, logout } = useAuth()
  if (!user) return null
  const initials = user.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()
  const avatar = 'grid shrink-0 place-items-center rounded-full bg-lilac font-semibold'

  return (
    <details className="absolute top-8 right-7 z-20">
      <summary className="flex cursor-pointer list-none items-center gap-2">
        <span className={`${avatar} size-11`}>{initials}</span>
        <ChevronDown className="size-5" />
      </summary>
      <div className="absolute right-0 mt-3 w-72 max-w-[calc(100vw-3rem)] overflow-hidden rounded-2xl border border-lilac bg-white shadow-xl">
        <div className="flex items-center gap-4 p-5">
          <span className={`${avatar} size-14 text-lg`}>{initials}</span>
          <div className="min-w-0">
            <p className="truncate text-base font-bold">{user.name}</p>
            {user.email && <p className="truncate text-sm text-gray-500">{user.email}</p>}
            <span className="mt-1 inline-block rounded-full bg-violet-100 px-3 py-0.5 text-xs font-semibold text-violet-800 capitalize">{user.role}</span>
          </div>
        </div>
        <button onClick={logout} className="flex w-full items-center gap-3 border-t border-lilac px-5 py-4 text-left font-semibold text-red-700 hover:bg-red-50">
          <LogOut className="size-5" /> Log out
        </button>
      </div>
    </details>
  )
}