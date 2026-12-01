import styled from '@emotion/styled'
import { Link } from 'react-router-dom'
import { Icono } from './Icono'

const Grupo = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.md};
`

const EnlaceAccion = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.xs};
  color: ${({ theme }) => theme.colors.primary};
  font-size: ${({ theme }) => theme.font.sizes.sm};
  font-weight: 600;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`

const BotonEliminar = styled.button`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.xs};
  border: none;
  padding: 0;
  background: none;
  color: ${({ theme }) => theme.colors.danger};
  font-family: inherit;
  font-size: ${({ theme }) => theme.font.sizes.sm};
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    text-decoration: underline;
  }

  &:disabled {
    opacity: 0.6;
    cursor: default;
  }
`

type Props = {
  editar: string
  borrando: boolean
  onEliminar: () => void
}

// Las acciones de una fila son las mismas en los dos listados
export function Acciones({ editar, borrando, onEliminar }: Props) {
  return (
    <Grupo>
      <EnlaceAccion to={editar}>
        <Icono nombre="lapiz" tamano={14} />
        Editar
      </EnlaceAccion>
      <BotonEliminar type="button" onClick={onEliminar} disabled={borrando}>
        <Icono nombre="borrar" tamano={14} />
        {borrando ? 'Eliminando…' : 'Eliminar'}
      </BotonEliminar>
    </Grupo>
  )
}
