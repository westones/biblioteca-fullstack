import styled from '@emotion/styled'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { EnlaceBoton, EnlaceSecundario } from './EnlaceBoton'
import { Estanteria } from './Estanteria'

const Seccion = styled.section`
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  align-items: center;
  gap: ${({ theme }) => theme.space.xxl};
  padding-top: ${({ theme }) => theme.space.xxl};
  padding-bottom: ${({ theme }) => theme.space.xxl};

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.space.xl};
    padding-top: ${({ theme }) => theme.space.xl};
  }
`

const Texto = styled.div`
  min-width: 0;
`

const Etiqueta = styled.p`
  margin: 0 0 ${({ theme }) => theme.space.sm};
  color: ${({ theme }) => theme.colors.primary};
  font-size: ${({ theme }) => theme.font.sizes.sm};
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
`

const Titulo = styled.h1`
  margin: 0;
  font-family: ${({ theme }) => theme.font.heading};
  font-size: clamp(2.5rem, 6vw, ${({ theme }) => theme.font.sizes.xxxl});
  font-weight: 600;
  line-height: 1.05;
  text-wrap: balance;
`

const Descripcion = styled.p`
  max-width: 52ch;
  margin: ${({ theme }) => `${theme.space.md} 0 0`};
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font.sizes.lg};
  line-height: 1.7;
`

const Acciones = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.space.md};
  margin-top: ${({ theme }) => theme.space.lg};
`

const Nota = styled.p`
  margin: ${({ theme }) => `${theme.space.md} 0 0`};
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font.sizes.sm};

  a {
    color: ${({ theme }) => theme.colors.primary};
    font-weight: 600;
    text-decoration: none;
  }

  a:hover {
    text-decoration: underline;
  }
`

export function Hero() {
  const { user } = useAuth()

  return (
    <Seccion>
      <Texto>
        <Etiqueta>Biblioteca abierta</Etiqueta>
        <Titulo>Tu próxima lectura empieza acá.</Titulo>
        <Descripcion>
          Explorá el catálogo completo, descubrí nuevos títulos y gestioná la biblioteca desde un
          solo lugar.
        </Descripcion>
        <Acciones>
          <EnlaceBoton to="/catalogo">Explorar catálogo</EnlaceBoton>
          {user ? (
            <EnlaceSecundario to="/panel">Ir a mi panel</EnlaceSecundario>
          ) : (
            <EnlaceSecundario to="/registro">Crear cuenta</EnlaceSecundario>
          )}
        </Acciones>
        {!user && (
          <Nota>
            ¿Ya tenés cuenta? <Link to="/login">Iniciá sesión</Link>
          </Nota>
        )}
      </Texto>
      <Estanteria />
    </Seccion>
  )
}
