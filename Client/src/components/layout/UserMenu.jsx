import { ChevronDown } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

export default function UserMenu() {
  const { user, logout } = useAuth()
  if (!user) return null
  const initials = user.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()
  return (
    <details className="absolute top-8 right-7 z-10">
      <summary className="flex list-none items-center gap-2"><span className="grid size-11 place-items-center rounded-full bg-lilac font-semibold">{initials}</span><ChevronDown className="size-5" /></summary>
      <button onClick={logout} className="absolute right-0 mt-2 rounded-lg border border-lilac bg-white px-4 py-2 whitespace-nowrap shadow">Log out</button>
    </details>
  )
}
