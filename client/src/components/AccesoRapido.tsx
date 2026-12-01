import styled from '@emotion/styled'
import { Link } from 'react-router-dom'
import { Icono, type NombreIcono } from './Icono'

const Enlace = styled(Link)`
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.space.md};
  padding: ${({ theme }) => theme.space.lg};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.surface};
  box-shadow: ${({ theme }) => theme.shadow.sm};
  text-decoration: none;
  transition: border-color 0.15s ease, transform 0.15s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    transform: translateY(-1px);
  }
`

const CajaIcono = styled.span`
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme }) => theme.colors.primarySoft};
  color: ${({ theme }) => theme.colors.primary};
`

const Texto = styled.span`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space.xs};
  min-width: 0;
`

const Titulo = styled.span`
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.font.sizes.md};
  font-weight: 600;
`

const Detalle = styled.span`
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font.sizes.sm};
  line-height: 1.5;
`

const Flecha = styled.span`
  margin-left: auto;
  color: ${({ theme }) => theme.colors.muted};
`

type Props = {
  to: string
  icono: NombreIcono
  titulo: string
  detalle: string
}

export function AccesoRapido({ to, icono, titulo, detalle }: Props) {
  return (
    <Enlace to={to}>
      <CajaIcono>
        <Icono nombre={icono} tamano={20} />
      </CajaIcono>
      <Texto>
        <Titulo>{titulo}</Titulo>
        <Detalle>{detalle}</Detalle>
      </Texto>
      <Flecha>
        <Icono nombre="flecha" tamano={16} />
      </Flecha>
    </Enlace>
  )
}
