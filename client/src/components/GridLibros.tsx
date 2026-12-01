import styled from '@emotion/styled'
import type { ReactNode } from 'react'

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: ${({ theme }) => theme.space.lg};

  @media (max-width: 520px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: ${({ theme }) => theme.space.md};
  }
`

// La misma grilla para la portada, el panel y el catálogo.
export function GridLibros({ children }: { children: ReactNode }) {
  return <Grid>{children}</Grid>
}
