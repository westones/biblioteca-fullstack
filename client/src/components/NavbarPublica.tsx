import styled from '@emotion/styled'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { Avatar } from './Avatar'
import { Contenedor } from './Contenedor'
import { EnlaceBoton } from './EnlaceBoton'
import { Icono } from './Icono'
import { MarcaBiblioteca } from './MarcaBiblioteca'

const Barra = styled.header`
  position: sticky;
  top: 0;
  z-index: 10;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
`

const Interior = styled(Contenedor)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space.md};
  min-height: 72px;
`

const Navegacion = styled.nav`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.lg};

  @media (max-width: 640px) {
    display: none;
  }
`

const Enlace = styled(NavLink)`
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font.sizes.sm};
  font-weight: 500;
  text-decoration: none;

  &:hover,
  &.active {
    color: ${({ theme }) => theme.colors.primary};
  }
`

const Cuenta = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.md};
`

const Usuario = styled(Link)`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.sm};
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.font.sizes.sm};
  font-weight: 500;
  text-decoration: none;

  @media (max-width: 640px) {
    span {
      display: none;
    }
  }
`

const Entrar = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.xs};
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.font.sizes.sm};
  font-weight: 600;
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`

export function NavbarPublica() {
  const { user } = useAuth()

  return (
    <Barra>
      <Interior>
        <MarcaBiblioteca />

        <Navegacion>
          <Enlace to="/" end>
            Inicio
          </Enlace>
          <Enlace to="/catalogo">Catálogo</Enlace>
        </Navegacion>

        <Cuenta>
          {user ? (
            <>
              <Usuario to="/perfil" title="Ver perfil">
                <Avatar nombre={user.username} tamano="sm" />
                <span>{user.username}</span>
              </Usuario>
              <EnlaceBoton to="/panel">Mi panel</EnlaceBoton>
            </>
          ) : (
            <>
              <Entrar to="/login">
                <Icono nombre="entrar" tamano={16} />
                Entrar
              </Entrar>
              <EnlaceBoton to="/registro">
                <Icono nombre="registro" tamano={16} />
                Crear cuenta
              </EnlaceBoton>
            </>
          )}
        </Cuenta>
      </Interior>
    </Barra>
  )
}
