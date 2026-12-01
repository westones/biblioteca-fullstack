import styled from '@emotion/styled'
import type { ComponentProps } from 'react'
import { Icono } from './Icono'

const Caja = styled.p`
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.space.sm};
  margin: 0;
  padding: ${({ theme }) => theme.space.md};
  border: 1px solid ${({ theme }) => theme.colors.danger};
  border-radius: ${({ theme }) => theme.radius.sm};
  color: ${({ theme }) => theme.colors.danger};
  line-height: 1.5;

  svg {
    flex-shrink: 0;
    margin-top: 2px;
  }
`

// El error de una petición se muestra como viene del backend, en texto claro.
export function Aviso({ children, ...props }: ComponentProps<'p'>) {
  return (
    <Caja {...props}>
      <Icono nombre="aviso" tamano={18} />
      <span>{children}</span>
    </Caja>
  )
}
