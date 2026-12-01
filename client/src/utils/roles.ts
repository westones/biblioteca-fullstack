import type { Usuario } from '../types/api'

const nombres: Record<Usuario['role'], string> = {
  admin: 'Administrador',
  user: 'Lector',
}

export const nombreRol = (rol: Usuario['role']) => nombres[rol]
