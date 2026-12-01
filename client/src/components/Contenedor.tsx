import styled from '@emotion/styled'

// Mismo ancho y márgenes para la navbar, el contenido y el pie de las páginas públicas.
export const Contenedor = styled.div`
  width: 100%;
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.space.lg};
`
