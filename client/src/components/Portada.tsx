import styled from '@emotion/styled'
import { usePortada } from '../hooks/usePortada'
import type { Libro } from '../types/api'

const Marco = styled.div`
  position: relative;
  aspect-ratio: 2 / 3;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.surfaceAlt};
`

const Alternativa = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: ${({ theme }) => theme.space.md};
  border-left: 6px solid ${({ theme }) => theme.colors.primary};
  background: ${({ theme }) => theme.colors.primaryDark};
  color: ${({ theme }) => theme.colors.surface};
`

const Genero = styled.span`
  font-size: ${({ theme }) => theme.font.sizes.xs};
  letter-spacing: 0.12em;
  text-transform: uppercase;
  opacity: 0.65;
`

const Titulo = styled.span`
  display: -webkit-box;
  overflow: hidden;
  font-family: ${({ theme }) => theme.font.heading};
  font-size: ${({ theme }) => theme.font.sizes.lg};
  line-height: 1.15;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 4;
`

const Autor = styled.span`
  font-size: ${({ theme }) => theme.font.sizes.xs};
  opacity: 0.75;
`

const Imagen = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
`

type Props = {
  libro: Libro
}

// Portada real de Open Library; si no hay, se dibuja una con los datos del libro.
export function Portada({ libro }: Props) {
  const { url, onError } = usePortada(libro)

  return (
    <Marco>
      <Alternativa aria-hidden={url ? 'true' : undefined}>
        <Genero>{libro.genero ?? 'Biblioteca'}</Genero>
        <Titulo>{libro.titulo}</Titulo>
        <Autor>{libro.autor}</Autor>
      </Alternativa>
      {url && (
        <Imagen
          src={url}
          alt={`Portada de ${libro.titulo}`}
          loading="lazy"
          decoding="async"
          onError={onError}
        />
      )}
    </Marco>
  )
}
