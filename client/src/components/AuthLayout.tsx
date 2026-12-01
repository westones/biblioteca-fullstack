import styled from '@emotion/styled'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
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

const PanelMarca = styled.aside`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space.xxl};
  padding: ${({ theme }) => theme.space.xxl};
  background: ${({ theme }) => theme.colors.primaryDark};
  color: ${({ theme }) => theme.colors.surface};

  @media (max-width: 860px) {
    display: none;
  }
`

const TextoMarca = styled.div`
  max-width: 460px;
`

const TituloMarca = styled.h1`
  margin: ${({ theme }) => `${theme.space.xl} 0 ${theme.space.md}`};
  font-family: ${({ theme }) => theme.font.heading};
  font-size: clamp(2rem, 4vw, ${({ theme }) => theme.font.sizes.xxl});
  font-weight: 600;
  line-height: 1.1;
`

const ParrafoMarca = styled.p`
  margin: 0;
  opacity: 0.78;
  font-size: ${({ theme }) => theme.font.sizes.md};
  line-height: 1.7;
`

const Lista = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space.sm};
  margin: ${({ theme }) => theme.space.lg} 0 0;
  padding: 0;
  list-style: none;
  font-size: ${({ theme }) => theme.font.sizes.sm};
  opacity: 0.85;

  li {
    display: flex;
    align-items: center;
    gap: ${({ theme }) => theme.space.sm};
  }

  li::before {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.surface};
    content: '';
    opacity: 0.7;
  }
`

const PieMarca = styled.p`
  margin: 0;
  font-size: ${({ theme }) => theme.font.sizes.xs};
  letter-spacing: 0.08em;
  text-transform: uppercase;
  opacity: 0.55;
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
      <PanelMarca>
        <MarcaBiblioteca claro />
        <TextoMarca>
          <TituloMarca>La biblioteca, a un clic.</TituloMarca>
          <ParrafoMarca>
            Entrá con tu cuenta o creá una nueva para guardar tu sesión y acceder al panel de la
            biblioteca.
          </ParrafoMarca>
          <Lista>
            <li>Catálogo abierto para consultar</li>
            <li>Sesión segura con cookie httpOnly</li>
            <li>Gestión simple de libros y socios</li>
          </Lista>
        </TextoMarca>
        <PieMarca>Catálogo abierto · Sesión segura</PieMarca>
      </PanelMarca>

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
