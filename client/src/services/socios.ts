import { apiFetch } from './api'
import type { DatosSocio, Socio } from '../types/api'

export function crearSocio(datos: DatosSocio) {
  return apiFetch<{ msg: string; socio: Socio }>('/socios', {
    method: 'POST',
    body: JSON.stringify(datos),
  })
}

export function actualizarSocio(id: string, datos: DatosSocio) {
  // El backend espera el id dentro del cuerpo, no en la URL
  return apiFetch<{ msg: string; socio: Socio }>('/socios', {
    method: 'PUT',
    body: JSON.stringify({ id, ...datos }),
  })
}

export function eliminarSocio(id: string) {
  return apiFetch<null>(`/socios/${id}`, { method: 'DELETE' })
}
