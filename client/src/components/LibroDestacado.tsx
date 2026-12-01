import styled from '@emotion/styled'
import { Link } from 'react-router-dom'
import type { Libro } from '../types/api'
import { Icono } from './Icono'
import { Portada } from './Portada'

const Ficha = styled.aside`
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.space.xxl};
  padding-top: ${({ theme }) => theme.space.sm};

  @media (max-width: 520px) {
    flex-direction: column;
    gap: ${({ theme }) => theme.space.lg};
  }
`

const MarcoPortada = styled.div`
  flex-shrink: 0;
  width: 190px;
`

const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space.xs};
  min-width: 0;
  padding-left: ${({ theme }) => theme.space.lg};
  border-left: 1px solid ${({ theme }) => theme.colors.border};

  @media (max-width: 520px) {
    padding-top: ${({ theme }) => theme.space.md};
    padding-left: 0;
    border-top: 1px solid ${({ theme }) => theme.colors.border};
    border-left: none;
  }
`

const Etiqueta = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.primary};
  font-family: ${({ theme }) => theme.font.mono};
  font-size: ${({ theme }) => theme.font.sizes.xs};
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
`

const Titulo = styled.h2`
  display: -webkit-box;
  overflow: hidden;
  margin: 0;
  font-family: ${({ theme }) => theme.font.heading};
  font-size: ${({ theme }) => theme.font.sizes.xl};
  font-weight: 600;
  line-height: 1.15;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 4;
`

const Autor = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font.sizes.md};
`

const Meta = styled.p`
  margin: ${({ theme }) => `${theme.space.xs} 0 0`};
  color: ${({ theme }) => theme.colors.muted};
  font-family: ${({ theme }) => theme.font.mono};
  font-size: ${({ theme }) => theme.font.sizes.xs};
  text-transform: capitalize;
`

const Estado = styled.span<{ $disponible: boolean }>`
  align-self: flex-start;
  margin-top: ${({ theme }) => theme.space.xs};
  padding: 2px ${({ theme }) => theme.space.sm};
  border-radius: 999px;
  background: ${({ theme, $disponible }) =>
    $disponible ? theme.colors.primarySoft : theme.colors.dangerSoft};
  color: ${({ theme, $disponible }) =>
    $disponible ? theme.colors.primary : theme.colors.danger};
  font-family: ${({ theme }) => theme.font.mono};
  font-size: ${({ theme }) => theme.font.sizes.xs};
  font-weight: 600;
`

const Enlace = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.xs};
  margin-top: ${({ theme }) => theme.space.md};
  color: ${({ theme }) => theme.colors.primary};
  font-size: ${({ theme }) => theme.font.sizes.sm};
  font-weight: 600;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`

const Esqueleto = styled.div`
  width: 190px;
  aspect-ratio: 2 / 3;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.surfaceAlt};
`

type Props = {
  libro?: Libro
  cargando: boolean
}

export function LibroDestacado({ libro, cargando }: Props) {
  return (
    <Ficha>
      <MarcoPortada>
        {libro ? <Portada libro={libro} /> : <Esqueleto aria-hidden="true" />}
      </MarcoPortada>
      <Info>
        <Etiqueta>Destacado del catálogo</Etiqueta>
        {libro ? (
          <>
            <Titulo>{libro.titulo}</Titulo>
            <Autor>{libro.autor}</Autor>
            <Meta>
              {libro.genero ?? 'Sin género'}
              {libro.anioPublicacion ? ` · ${libro.anioPublicacion}` : ''}
            </Meta>
            <Estado $disponible={libro.disponible}>
              {libro.disponible ? 'Disponible' : 'Prestado'}
            </Estado>
            <Enlace to="/catalogo">
              Ver en el catálogo
              <Icono nombre="flecha" tamano={16} />
            </Enlace>
          </>
        ) : (
          <Titulo>{cargando ? 'Cargando el catálogo…' : 'Descubre el catálogo'}</Titulo>
        )}
      </Info>
    </Ficha>
  )
}
