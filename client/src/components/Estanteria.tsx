import styled from '@emotion/styled'

type Tono = 'primary' | 'primaryDark' | 'text' | 'muted'

const libros = [
  { titulo: 'Novela', alto: 190, tono: 'primaryDark' },
  { titulo: 'Ensayo', alto: 160, tono: 'primary' },
  { titulo: 'Poesía', alto: 210, tono: 'text' },
  { titulo: 'Historia', alto: 150, tono: 'primary' },
  { titulo: 'Infantil', alto: 175, tono: 'muted' },
] as const

const Escena = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  min-height: 280px;
  padding: ${({ theme }) => theme.space.lg};
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.colors.surfaceAlt};
`

const Pila = styled.div`
  display: flex;
  align-items: flex-end;
  gap: ${({ theme }) => theme.space.sm};
`

const Lomo = styled.div<{ $alto: number; $tono: Tono }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: ${({ $alto }) => `${$alto}px`};
  padding: ${({ theme }) => `${theme.space.sm} 0`};
  border-radius: ${({ theme }) => `${theme.radius.sm} ${theme.radius.sm} 0 0`};
  background: ${({ theme, $tono }) => theme.colors[$tono]};
  color: ${({ theme }) => theme.colors.surface};
  font-family: ${({ theme }) => theme.font.heading};
  font-size: ${({ theme }) => theme.font.sizes.sm};
  letter-spacing: 0.08em;
  text-transform: uppercase;
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  box-shadow: ${({ theme }) => theme.shadow.sm};
`

const Base = styled.div`
  width: 100%;
  max-width: 300px;
  height: 10px;
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme }) => theme.colors.border};
`

// Ilustración armada con CSS: no depende de imágenes externas.
export function Estanteria() {
  return (
    <Escena aria-hidden="true">
      <Pila>
        {libros.map((libro) => (
          <Lomo key={libro.titulo} $alto={libro.alto} $tono={libro.tono}>
            {libro.titulo}
          </Lomo>
        ))}
      </Pila>
      <Base />
    </Escena>
  )
}
