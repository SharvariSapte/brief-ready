import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import DashboardLayout from '../layouts/DashboardLayout'
import Signup from '../pages/Signup'
import ProviderDashboard from '../pages/ProviderDashboard'
import ClientDashboard from '../pages/ClientDashboard'
import Login from '../pages/Login'
import ProjectPage from '../pages/ProjectPage'
function RequireRole({ role, children }) {
  const { user } = useAuth()
  const { pathname } = useLocation()
  if (!user) {
    if (pathname.startsWith('/join/')) sessionStorage.setItem('join', pathname)
    return <Navigate to="/signup" replace />
  }
  if (user.role !== role) return <Navigate to={`/${user.role}`} replace />
  return children
}

function ProjectRoute() {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return <ProjectPage />
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route element={<DashboardLayout />}>
        <Route path="/provider" element={<RequireRole role="provider"><ProviderDashboard /></RequireRole>} />
        <Route path="/client" element={<RequireRole role="client"><ClientDashboard /></RequireRole>} />
        <Route path="/projects/:id" element={<ProjectRoute />} />
        <Route path="/join/:token" element={<RequireRole role="client"><ClientDashboard /></RequireRole>} />
      </Route>
      <Route path="*" element={<Navigate to="/signup" replace />} />
    </Routes>
  )
}
