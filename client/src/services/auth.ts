import { apiFetch } from './api'
import type { Usuario } from '../types/api'
import type { DatosRegistro } from '../types/auth'

export function iniciarSesion(email: string, password: string) {
  return apiFetch<{ user: Usuario }>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
}

export function registrar(datos: DatosRegistro) {
  return apiFetch<{ msg: string; user: Usuario }>('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify(datos),
  })
}

export function cerrarSesion() {
  return apiFetch('/api/auth/logout', { method: 'POST' })
}

export function obtenerPerfil() {
  return apiFetch<{ user: Usuario }>('/api/auth/profile')
}
