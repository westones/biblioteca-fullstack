import styled from '@emotion/styled'
import { Link } from 'react-router-dom'
import type { Libro } from '../types/api'
import { Aviso } from './Aviso'
import { GridLibros } from './GridLibros'
import { Icono } from './Icono'
import { LibroCard } from './LibroCard'
import { Texto } from './Texto'
import { Vacio } from './Vacio'

const Seccion = styled.section`
  margin-top: ${({ theme }) => theme.space.xxl};
`

const Cabecera = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space.md};
  margin-bottom: ${({ theme }) => theme.space.lg};

  @media (max-width: 520px) {
    flex-direction: column;
    align-items: flex-start;
    gap: ${({ theme }) => theme.space.xs};
  }
`

const Titulo = styled.h2`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.xs};
  margin: 0;
  font-family: ${({ theme }) => theme.font.heading};
  font-size: ${({ theme }) => theme.font.sizes.xl};
  font-weight: 600;
`

const Enlace = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.xs};
  color: ${({ theme }) => theme.colors.primary};
  font-size: ${({ theme }) => theme.font.sizes.sm};
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;

  &:hover {
    text-decoration: underline;
  }
`

type Props = {
  titulo: string
  libros: Libro[]
  loading: boolean
  error: string | null
  enlace?: string
  textoEnlace?: string
  vacio?: string
}

export function SeccionLibros({
  titulo,
  libros,
  loading,
  error,
  enlace,
  textoEnlace = 'Ver todo',
  vacio = 'No hay libros para mostrar.',
}: Props) {
  return (
    <Seccion>
      <Cabecera>
        <Titulo>
          <Icono nombre="libro" tamano={20} />
          {titulo}
        </Titulo>
        {enlace && (
          <Enlace to={enlace}>
            {textoEnlace}
            <Icono nombre="flecha" tamano={16} />
          </Enlace>
        )}
      </Cabecera>

      {loading && <Texto>Cargando libros…</Texto>}
      {error && <Aviso>No se pudieron cargar los libros: {error}</Aviso>}
      {!loading && !error && libros.length === 0 && <Vacio>{vacio}</Vacio>}

      {!loading && !error && libros.length > 0 && (
        <GridLibros>
          {libros.map((libro) => (
            <LibroCard key={libro._id} libro={libro} />
          ))}
        </GridLibros>
      )}
    </Seccion>
  )
}
