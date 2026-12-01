import styled from '@emotion/styled'
import { Outlet } from 'react-router-dom'
import { Contenedor } from './Contenedor'
import { Icono } from './Icono'
import { NavbarPublica } from './NavbarPublica'

const Pagina = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`

const Contenido = styled.div`
  flex: 1;
`

const Pie = styled.footer`
  margin-top: ${({ theme }) => theme.space.xxl};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
`

const Interior = styled(Contenedor)`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space.md};
  padding-top: ${({ theme }) => theme.space.lg};
  padding-bottom: ${({ theme }) => theme.space.lg};
`

const Marca = styled.p`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.xs};
  margin: 0;
  font-family: ${({ theme }) => theme.font.heading};
  font-size: ${({ theme }) => theme.font.sizes.md};
  font-weight: 600;
`

const Texto = styled.p`
  margin: ${({ theme }) => `${theme.space.xs} 0 0`};
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font.sizes.xs};
`

const Enlaces = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.xs};
  color: ${({ theme }) => theme.colors.muted};
  font-family: ${({ theme }) => theme.font.mono};
  font-size: ${({ theme }) => theme.font.sizes.xs};
  text-transform: uppercase;
  letter-spacing: 0.06em;
`

export function LayoutPublico() {
  return (
    <Pagina>
      <NavbarPublica />
      <Contenido>
        <Outlet />
      </Contenido>
      <Pie>
        <Interior>
          <div>
            <Marca>
              <Icono nombre="biblioteca" tamano={16} />
              Biblioteca
            </Marca>
            <Texto>Un catálogo abierto para leer, aprender y compartir.</Texto>
          </div>
          <Enlaces>
            <Icono nombre="libro" tamano={14} />
            Catálogo abierto
          </Enlaces>
        </Interior>
      </Pie>
    </Pagina>
  )
}
