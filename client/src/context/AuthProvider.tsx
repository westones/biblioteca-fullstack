import { useEffect, useState, type ReactNode } from 'react'
import { cerrarSesion, iniciarSesion, obtenerPerfil } from '../services/auth'
import type { Usuario } from '../types/api'
import { AuthContext } from './AuthContext'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Usuario | null>(null)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    obtenerPerfil()
      .then((data) => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setChecking(false))
  }, [])

  const login = async (email: string, password: string) => {
    const data = await iniciarSesion(email, password)
    setUser(data.user)
  }

  const logout = async () => {
    // Si el logout del servidor falla, la sesión local se cierra igual
    await cerrarSesion().catch(() => undefined)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, checking, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
