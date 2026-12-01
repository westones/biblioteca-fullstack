import styled from '@emotion/styled'
import type { ReactNode } from 'react'
import { Icono } from './Icono'

const Caja = styled.div`
  display: grid;
  place-items: center;
  gap: ${({ theme }) => theme.space.md};
  padding: ${({ theme }) => `${theme.space.xxl} ${theme.space.md}`};
  border: 1px dashed ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.primary};
  text-align: center;

  p {
    max-width: 46ch;
    margin: 0;
    color: ${({ theme }) => theme.colors.muted};
    line-height: 1.6;
  }
`

export function Vacio({ children }: { children: ReactNode }) {
  return (
    <Caja>
      <Icono nombre="libro" tamano={30} />
      <p>{children}</p>
    </Caja>
  )
}
