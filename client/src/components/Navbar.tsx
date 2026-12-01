import styled from '@emotion/styled'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { Avatar } from './Avatar'
import { Icono } from './Icono'
import { MarcaBiblioteca } from './MarcaBiblioteca'

const Barra = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space.md};
  padding: ${({ theme }) => `${theme.space.md} ${theme.space.xl}`};
  background: ${({ theme }) => theme.colors.surface};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  @media (max-width: 520px) {
    gap: ${({ theme }) => theme.space.sm};
    padding: ${({ theme }) => theme.space.md};
  }
`

const Acciones = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.md};
`

const Usuario = styled(Link)`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.sm};
  padding: ${({ theme }) => `${theme.space.xs} ${theme.space.sm}`};
  border-radius: ${({ theme }) => theme.radius.sm};
  color: ${({ theme }) => theme.colors.text};
  text-decoration: none;

  &:hover {
    background: ${({ theme }) => theme.colors.bg};
  }
`

const NombreUsuario = styled.span`
  font-size: ${({ theme }) => theme.font.sizes.sm};
  font-weight: 500;

  @media (max-width: 520px) {
    display: none;
  }
`

const Salir = styled.button`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.xs};
  padding: ${({ theme }) => `${theme.space.xs} ${theme.space.md}`};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.sm};
  background: transparent;
  color: ${({ theme }) => theme.colors.text};
  font-family: inherit;
  font-size: ${({ theme }) => theme.font.sizes.sm};
  cursor: pointer;

  &:hover {
    border-color: ${({ theme }) => theme.colors.danger};
    color: ${({ theme }) => theme.colors.danger};
  }
`

export function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/', { replace: true })
  }

  return (
    <Barra>
      <MarcaBiblioteca to="/panel" />
      <Acciones>
        {user && (
          <Usuario to="/perfil" title="Ver perfil">
            <Avatar nombre={user.username} tamano="sm" />
            <NombreUsuario>{user.username}</NombreUsuario>
          </Usuario>
        )}
        <Salir type="button" onClick={handleLogout}>
          <Icono nombre="salir" tamano={16} />
          Salir
        </Salir>
      </Acciones>
    </Barra>
  )
}
