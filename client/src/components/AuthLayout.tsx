import styled from '@emotion/styled'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { AuthBrandPanel } from './AuthBrandPanel'
import { MarcaBiblioteca } from './MarcaBiblioteca'

const Pagina = styled.main`
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  min-height: 100vh;
  background: ${({ theme }) => theme.colors.surface};

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`

const PanelFormulario = styled.section`
  display: grid;
  place-items: center;
  padding: ${({ theme }) => theme.space.xl};
`

const Caja = styled.div`
  width: 100%;
  max-width: 420px;
`

const Compacta = styled.div`
  display: none;
  margin-bottom: ${({ theme }) => theme.space.xl};

  @media (max-width: 860px) {
    display: block;
  }
`

const Volver = styled(Link)`
  display: inline-block;
  margin-top: ${({ theme }) => theme.space.lg};
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font.sizes.sm};
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`

// Marco compartido por el login y el registro.
export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <Pagina>
      <AuthBrandPanel />
      <PanelFormulario>
        <Caja>
          <Compacta>
            <MarcaBiblioteca />
          </Compacta>
          {children}
          <Volver to="/">Volver al inicio</Volver>
        </Caja>
      </PanelFormulario>
    </Pagina>
  )
}
