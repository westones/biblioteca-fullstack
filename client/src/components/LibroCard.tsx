import styled from '@emotion/styled'
import type { Libro } from '../types/api'
import { Portada } from './Portada'

const Tarjeta = styled.article`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space.sm};
  min-width: 0;
`

const Cuerpo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space.xs};
  min-width: 0;
`

const Titulo = styled.h3`
  display: -webkit-box;
  overflow: hidden;
  margin: 0;
  font-family: ${({ theme }) => theme.font.heading};
  font-size: ${({ theme }) => theme.font.sizes.md};
  font-weight: 600;
  line-height: 1.25;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
`

const Autor = styled.p`
  margin: 0;
  overflow: hidden;
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font.sizes.sm};
  text-overflow: ellipsis;
  white-space: nowrap;
`

const Pie = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space.sm};
  margin-top: ${({ theme }) => theme.space.xs};
`

const Genero = styled.span`
  min-width: 0;
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font.sizes.xs};
  line-height: 1.35;
  text-transform: capitalize;
`

const Estado = styled.span<{ $disponible: boolean }>`
  flex-shrink: 0;
  padding: 2px ${({ theme }) => theme.space.sm};
  border-radius: 999px;
  background: ${({ theme, $disponible }) =>
    $disponible ? theme.colors.primarySoft : theme.colors.dangerSoft};
  color: ${({ theme, $disponible }) =>
    $disponible ? theme.colors.primary : theme.colors.danger};
  font-size: ${({ theme }) => theme.font.sizes.xs};
  font-weight: 600;
`

export function LibroCard({ libro }: { libro: Libro }) {
  return (
    <Tarjeta>
      <Portada libro={libro} />
      <Cuerpo>
        <Titulo>{libro.titulo}</Titulo>
        <Autor>{libro.autor}</Autor>
        <Pie>
          <Genero>
            {libro.genero ?? 'Sin género'}
            {libro.anioPublicacion ? ` · ${libro.anioPublicacion}` : ''}
          </Genero>
          <Estado $disponible={libro.disponible}>
            {libro.disponible ? 'Disponible' : 'Prestado'}
          </Estado>
        </Pie>
      </Cuerpo>
    </Tarjeta>
  )
}
