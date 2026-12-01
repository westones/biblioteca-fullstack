import styled from '@emotion/styled'
import { Estanteria } from './Estanteria'
import { MarcaBiblioteca } from './MarcaBiblioteca'

const Panel = styled.aside`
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

const Texto = styled.div`
  max-width: 460px;
`

const Titulo = styled.h1`
  margin: ${({ theme }) => `${theme.space.xl} 0 ${theme.space.md}`};
  font-family: ${({ theme }) => theme.font.heading};
  font-size: clamp(2rem, 4vw, ${({ theme }) => theme.font.sizes.xxl});
  font-weight: 600;
  line-height: 1.1;
`

const Parrafo = styled.p`
  margin: 0;
  opacity: 0.78;
  font-size: ${({ theme }) => theme.font.sizes.md};
  line-height: 1.7;
`

const Ilustracion = styled.div`
  margin-top: ${({ theme }) => theme.space.lg};
`

const Pie = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.font.mono};
  font-size: ${({ theme }) => theme.font.sizes.xs};
  letter-spacing: 0.08em;
  text-transform: uppercase;
  opacity: 0.55;
`

export function AuthBrandPanel() {
  return (
    <Panel>
      <MarcaBiblioteca claro />
      <Texto>
        <Titulo>La biblioteca, a un clic.</Titulo>
        <Parrafo>
          Entra con tu cuenta o crea una nueva para guardar tu sesión y acceder al panel de la
          biblioteca.
        </Parrafo>
        <Ilustracion>
          <Estanteria />
        </Ilustracion>
      </Texto>
      <Pie>Catálogo abierto · Sesión segura</Pie>
    </Panel>
  )
}
