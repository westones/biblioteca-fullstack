import styled from '@emotion/styled'
import { useEffect, type ReactNode } from 'react'
import { Boton } from './Boton'

const Fondo = styled.div`
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.space.md};
  background: rgba(29, 27, 24, 0.45);
`

const Caja = styled.div`
  width: 100%;
  max-width: 420px;
  padding: ${({ theme }) => theme.space.lg};
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.surface};
  box-shadow: 0 24px 48px rgba(29, 27, 24, 0.24);
`

const Titulo = styled.h2`
  margin: 0 0 ${({ theme }) => theme.space.sm};
  font-family: ${({ theme }) => theme.font.heading};
  font-size: ${({ theme }) => theme.font.sizes.lg};
`

const Mensaje = styled.p`
  margin: 0 0 ${({ theme }) => theme.space.lg};
  color: ${({ theme }) => theme.colors.muted};
  line-height: 1.6;
`

const Acciones = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: ${({ theme }) => theme.space.sm};
`

const Cancelar = styled.button`
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: ${({ theme }) => `${theme.space.sm} ${theme.space.lg}`};
  background: none;
  color: ${({ theme }) => theme.colors.muted};
  font-family: inherit;
  font-size: ${({ theme }) => theme.font.sizes.md};
  cursor: pointer;

  &:hover:not(:disabled) {
    color: ${({ theme }) => theme.colors.text};
  }

  &:disabled {
    opacity: 0.6;
    cursor: default;
  }
`

type Props = {
  abierto: boolean
  titulo: string
  mensaje: ReactNode
  confirmando?: boolean
  onCancelar: () => void
  onConfirmar: () => void
}

// Para las acciones que no se deshacen, como eliminar
export function DialogoConfirmacion({
  abierto,
  titulo,
  mensaje,
  confirmando = false,
  onCancelar,
  onConfirmar,
}: Props) {
  useEffect(() => {
    if (!abierto) return

    const cerrarConEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCancelar()
    }

    window.addEventListener('keydown', cerrarConEscape)
    return () => window.removeEventListener('keydown', cerrarConEscape)
  }, [abierto, onCancelar])

  if (!abierto) return null

  return (
    <Fondo onClick={onCancelar}>
      <Caja
        role="dialog"
        aria-modal="true"
        aria-label={titulo}
        onClick={(event) => event.stopPropagation()}
      >
        <Titulo>{titulo}</Titulo>
        <Mensaje>{mensaje}</Mensaje>
        <Acciones>
          <Cancelar type="button" onClick={onCancelar} disabled={confirmando}>
            Cancelar
          </Cancelar>
          <Boton type="button" $peligro onClick={onConfirmar} disabled={confirmando}>
            {confirmando ? 'Eliminando…' : 'Eliminar'}
          </Boton>
        </Acciones>
      </Caja>
    </Fondo>
  )
}
