import styled from '@emotion/styled'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { Icono } from './Icono'

const Menu = styled.aside`
  position: sticky;
  top: 0;
  flex-shrink: 0;
  align-self: flex-start;
  width: 230px;
  height: 100vh;
  padding: ${({ theme }) => theme.space.lg};
  overflow-y: auto;
  background: ${({ theme }) => theme.colors.text};
  color: ${({ theme }) => theme.colors.surface};

  @media (max-width: 760px) {
    position: static;
    display: flex;
    gap: ${({ theme }) => theme.space.xs};
    width: 100%;
    height: auto;
    padding: ${({ theme }) => `${theme.space.sm} ${theme.space.md}`};
    overflow-x: auto;
  }
`

const Grupo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space.xs};

  & + & {
    margin-top: ${({ theme }) => theme.space.lg};
  }

  @media (max-width: 760px) {
    flex-direction: row;
    gap: ${({ theme }) => theme.space.xs};

    & + & {
      margin-top: 0;
    }
  }
`

const Etiqueta = styled.p`
  margin: 0 0 ${({ theme }) => theme.space.sm};
  font-size: ${({ theme }) => theme.font.sizes.xs};
  letter-spacing: 0.1em;
  text-transform: uppercase;
  opacity: 0.55;

  @media (max-width: 760px) {
    display: none;
  }
`

const Enlace = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.sm};
  padding: ${({ theme }) => `${theme.space.sm} ${theme.space.md}`};
  border-left: 3px solid transparent;
  border-radius: ${({ theme }) => theme.radius.sm};
  color: ${({ theme }) => theme.colors.surface};
  font-size: ${({ theme }) => theme.font.sizes.md};
  text-decoration: none;
  opacity: 0.72;
  transition: background 0.15s ease, opacity 0.15s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.primaryDark};
    opacity: 1;
  }

  &.active {
    border-left-color: ${({ theme }) => theme.colors.surface};
    background: ${({ theme }) => theme.colors.primary};
    font-weight: 600;
    opacity: 1;
  }

  @media (max-width: 760px) {
    padding: ${({ theme }) => `${theme.space.xs} ${theme.space.sm}`};
    border-left: none;
    white-space: nowrap;
  }
`

export function Sidebar() {
  const { user } = useAuth()
  const esAdmin = user?.role === 'admin'

  return (
    <Menu>
      <Grupo>
        <Etiqueta>Biblioteca</Etiqueta>
        <Enlace to="/panel">
          <Icono nombre="inicio" />
          Panel
        </Enlace>
        <Enlace to="/catalogo">
          <Icono nombre="libro" />
          Catálogo
        </Enlace>
        <Enlace to="/libros">
          <Icono nombre="libros" />
          Libros
        </Enlace>
      </Grupo>

      {esAdmin && (
        <Grupo>
          <Etiqueta>Administración</Etiqueta>
          <Enlace to="/socios">
            <Icono nombre="socios" />
            Socios
          </Enlace>
        </Grupo>
      )}

      <Grupo>
        <Etiqueta>Cuenta</Etiqueta>
        <Enlace to="/perfil">
          <Icono nombre="perfil" />
          Perfil
        </Enlace>
      </Grupo>
    </Menu>
  )
}
