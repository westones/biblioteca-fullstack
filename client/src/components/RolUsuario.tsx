import styled from '@emotion/styled'
import type { Usuario } from '../types/api'
import { nombreRol } from '../utils/roles'

const Etiqueta = styled.span`
  display: inline-block;
  padding: 2px ${({ theme }) => theme.space.sm};
  border: 1px solid ${({ theme }) => theme.colors.primary};
  border-radius: ${({ theme }) => theme.radius.sm};
  color: ${({ theme }) => theme.colors.primary};
  font-size: ${({ theme }) => theme.font.sizes.xs};
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
`

export function RolUsuario({ rol }: { rol: Usuario['role'] }) {
  return <Etiqueta>{nombreRol(rol)}</Etiqueta>
}
