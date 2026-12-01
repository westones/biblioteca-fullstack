import styled from '@emotion/styled'
import { Link } from 'react-router-dom'
import { Icono } from '../components/Icono'

const Pagina = styled.main`
  min-height: 60vh;
  display: grid;
  place-items: center;
  padding: ${({ theme }) => theme.space.xxl} ${({ theme }) => theme.space.lg};
  text-align: center;
`

const IconoCaja = styled.span`
  display: inline-grid;
  place-items: center;
  width: 52px;
  height: 52px;
  margin-bottom: ${({ theme }) => theme.space.md};
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme }) => theme.colors.primarySoft};
  color: ${({ theme }) => theme.colors.primary};
`

const Codigo = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.font.heading};
  font-size: ${({ theme }) => theme.font.sizes.xxl};
  color: ${({ theme }) => theme.colors.primary};
`

const Titulo = styled.h1`
  margin: ${({ theme }) => `${theme.space.xs} 0 ${theme.space.sm}`};
  font-size: ${({ theme }) => theme.font.sizes.lg};
`

const Texto = styled.p`
  margin: 0 0 ${({ theme }) => theme.space.lg};
  color: ${({ theme }) => theme.colors.muted};
`

const Enlace = styled(Link)`
  color: ${({ theme }) => theme.colors.primary};
  font-weight: 600;
`

export function NotFound() {
  return (
    <Pagina>
      <div>
        <IconoCaja>
          <Icono nombre="biblioteca" tamano={26} />
        </IconoCaja>
        <Codigo>404</Codigo>
        <Titulo>Página no encontrada</Titulo>
        <Texto>La dirección que buscas no existe o cambió de lugar.</Texto>
        <Enlace to="/">Volver al inicio</Enlace>
      </div>
    </Pagina>
  )
}
