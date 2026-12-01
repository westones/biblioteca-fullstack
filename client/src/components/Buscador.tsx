import styled from '@emotion/styled'
import { Icono } from './Icono'

const Contenedor = styled.label`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space.xs};
  width: 100%;
  max-width: 420px;
  margin: ${({ theme }) => `${theme.space.md} 0`};
`

const Etiqueta = styled.span`
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font.sizes.sm};
`

const Caja = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
`

const IconoBuscar = styled.span`
  position: absolute;
  left: ${({ theme }) => theme.space.md};
  display: flex;
  color: ${({ theme }) => theme.colors.muted};
  pointer-events: none;
`

const Entrada = styled.input`
  width: 100%;
  padding: ${({ theme }) => `${theme.space.sm} ${theme.space.md}`};
  padding-left: ${({ theme }) => `calc(${theme.space.md} + 28px)`};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  font-family: inherit;
  font-size: ${({ theme }) => theme.font.sizes.md};

  &:focus {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 1px;
  }
`

type Props = {
  etiqueta: string
  valor: string
  onChange: (valor: string) => void
  placeholder?: string
}

// Campo de búsqueda con icono; filtra mientras se escribe.
export function Buscador({ etiqueta, valor, onChange, placeholder }: Props) {
  return (
    <Contenedor>
      <Etiqueta>{etiqueta}</Etiqueta>
      <Caja>
        <IconoBuscar>
          <Icono nombre="buscar" tamano={18} />
        </IconoBuscar>
        <Entrada
          type="search"
          value={valor}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
        />
      </Caja>
    </Contenedor>
  )
}
