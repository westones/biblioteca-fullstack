import { css } from '@emotion/react'
import styled from '@emotion/styled'
import { Link } from 'react-router-dom'
import type { AppTheme } from '../styles/theme'

const marcaBase = ({ theme }: { theme: AppTheme }) => css`
  display: flex;
  align-items: center;
  gap: ${theme.space.sm};
  text-decoration: none;
`

const logoBase = ({ theme }: { theme: AppTheme }) => css`
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: ${theme.radius.sm};
  font-family: ${theme.font.heading};
  font-size: ${theme.font.sizes.lg};
  line-height: 1;
`

const MarcaOscura = styled(Link)`
  ${marcaBase}
  color: ${({ theme }) => theme.colors.text};
`

const MarcaClara = styled(Link)`
  ${marcaBase}
  color: ${({ theme }) => theme.colors.surface};
`

const LogoOscuro = styled.span`
  ${logoBase}
  background: ${({ theme }) => theme.colors.primaryDark};
  color: ${({ theme }) => theme.colors.surface};
`

const LogoClaro = styled.span`
  ${logoBase}
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.primaryDark};
`

const Nombre = styled.span`
  font-family: ${({ theme }) => theme.font.heading};
  font-size: ${({ theme }) => theme.font.sizes.lg};
  font-weight: 600;
`

type Props = {
  to?: string
  claro?: boolean
}

export function MarcaBiblioteca({ to = '/', claro }: Props) {
  if (claro) {
    return (
      <MarcaClara to={to}>
        <LogoClaro aria-hidden="true">B</LogoClaro>
        <Nombre>Biblioteca</Nombre>
      </MarcaClara>
    )
  }

  return (
    <MarcaOscura to={to}>
      <LogoOscuro aria-hidden="true">B</LogoOscuro>
      <Nombre>Biblioteca</Nombre>
    </MarcaOscura>
  )
}
