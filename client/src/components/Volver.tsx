import styled from '@emotion/styled'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Icono } from './Icono'

const Enlace = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.xs};
  margin-top: ${({ theme }) => theme.space.md};
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font.sizes.sm};
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`

type Props = {
  to: string
  children: ReactNode
}

export function Volver({ to, children }: Props) {
  return (
    <Enlace to={to}>
      <Icono nombre="atras" tamano={14} />
      {children}
    </Enlace>
  )
}
