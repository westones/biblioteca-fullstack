import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

// La sección de socios solo la ve un administrador.
export function RutaAdmin() {
  const { user } = useAuth()

  if (user?.role !== 'admin') {
    return <Navigate to="/panel" replace />
  }

  return <Outlet />
}
