import styled from '@emotion/styled'
import { Boton } from './Boton'
import { Icono } from './Icono'

const Barra = styled.nav`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.space.md};
  margin-top: ${({ theme }) => theme.space.xl};
`

const Texto = styled.span`
  color: ${({ theme }) => theme.colors.muted};
  font-family: ${({ theme }) => theme.font.mono};
  font-size: ${({ theme }) => theme.font.sizes.xs};
`

type Props = {
  pagina: number
  totalPaginas: number
  hayAnterior: boolean
  haySiguiente: boolean
  cambiando: boolean
  onCambiar: (pagina: number) => void
}

export function Paginacion({
  pagina,
  totalPaginas,
  hayAnterior,
  haySiguiente,
  cambiando,
  onCambiar,
}: Props) {
  if (totalPaginas <= 1) return null

  return (
    <Barra aria-label="Paginación del catálogo">
      <Boton
        type="button"
        $secundario
        disabled={!hayAnterior || cambiando}
        onClick={() => onCambiar(pagina - 1)}
      >
        <Icono nombre="atras" tamano={16} />
        Anterior
      </Boton>
      <Texto>
        Página {pagina} de {totalPaginas}
      </Texto>
      <Boton
        type="button"
        $secundario
        disabled={!haySiguiente || cambiando}
        onClick={() => onCambiar(pagina + 1)}
      >
        Siguiente
        <Icono nombre="siguiente" tamano={16} />
      </Boton>
    </Barra>
  )
}
