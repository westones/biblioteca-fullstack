import styled from '@emotion/styled'
import type { ReactNode } from 'react'

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: ${({ theme }) => theme.space.md};
`

// Agrupa las tarjetas de números para que la portada y el panel se vean igual.
export function Estadisticas({ children }: { children: ReactNode }) {
  return <Grid>{children}</Grid>
}
