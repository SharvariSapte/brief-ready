import { Outlet } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar'
import UserMenu from '../components/layout/UserMenu'

export default function DashboardLayout() {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar />
      <main className="relative flex min-w-0 flex-1 flex-col"><UserMenu /><Outlet /></main>
    </div>
  )
}
