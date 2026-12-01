import styled from '@emotion/styled'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import type { Libro } from '../types/api'
import { EnlaceBoton, EnlaceSecundario } from './EnlaceBoton'
import { Icono } from './Icono'
import { LibroDestacado } from './LibroDestacado'

const Seccion = styled.section`
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  align-items: center;
  gap: ${({ theme }) => theme.space.xxl};
  padding-top: ${({ theme }) => theme.space.xxl};
  padding-bottom: ${({ theme }) => theme.space.xxl};

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.space.xl};
    padding-top: ${({ theme }) => theme.space.xl};
  }
`

const Texto = styled.div`
  min-width: 0;
`

const Etiqueta = styled.p`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.xs};
  margin: 0 0 ${({ theme }) => theme.space.sm};
  color: ${({ theme }) => theme.colors.primary};
  font-family: ${({ theme }) => theme.font.mono};
  font-size: ${({ theme }) => theme.font.sizes.xs};
  font-weight: 600;
  letter-spacing: 0.12em;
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

type Props = {
  destacado?: Libro
  cargando: boolean
}

export function Hero({ destacado, cargando }: Props) {
  const { user } = useAuth()

  return (
    <Seccion>
      <Texto>
        <Etiqueta>
          <Icono nombre="biblioteca" tamano={16} />
          Biblioteca abierta
        </Etiqueta>
        <Titulo>Un catálogo abierto para leer sin prisa.</Titulo>
        <Descripcion>
          Explora la colección, descubre nuevos títulos y gestiona la biblioteca desde un solo
          lugar.
        </Descripcion>
        <Acciones>
          <EnlaceBoton to="/catalogo">
            <Icono nombre="libro" tamano={18} />
            Explorar catálogo
          </EnlaceBoton>
          {user ? (
            <EnlaceSecundario to="/panel">
              <Icono nombre="flecha" tamano={18} />
              Ir a mi panel
            </EnlaceSecundario>
          ) : (
            <EnlaceSecundario to="/registro">
              <Icono nombre="registro" tamano={18} />
              Crear cuenta
            </EnlaceSecundario>
          )}
        </Acciones>
        {!user && (
          <Nota>
            ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
          </Nota>
        )}
      </Texto>

      <LibroDestacado libro={destacado} cargando={cargando} />
    </Seccion>
  )
}
