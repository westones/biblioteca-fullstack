import { css } from '@emotion/react'
import styled from '@emotion/styled'
import { Link } from 'react-router-dom'
import type { AppTheme } from '../styles/theme'

const base = ({ theme }: { theme: AppTheme }) => css`
  display: inline-flex;
  align-items: center;
  gap: ${theme.space.sm};
  border: 1px solid transparent;
  border-radius: ${theme.radius.md};
  padding: ${theme.space.sm} ${theme.space.lg};
  font-size: ${theme.font.sizes.md};
  text-decoration: none;
  white-space: nowrap;
  transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
`

// Mismo aspecto que Boton, pero navegando con el router.
export const EnlaceBoton = styled(Link)`
  ${base}
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.surface};

  &:hover {
    background: ${({ theme }) => theme.colors.primaryDark};
    color: ${({ theme }) => theme.colors.surface};
  }
`

export const EnlaceSecundario = styled(Link)`
  ${base}
  border-color: ${({ theme }) => theme.colors.border};
  background: transparent;
  color: ${({ theme }) => theme.colors.text};

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.bg};
    color: ${({ theme }) => theme.colors.primary};
  }
`
