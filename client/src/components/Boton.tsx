import styled from '@emotion/styled'

export const Boton = styled.button<{ $peligro?: boolean; $secundario?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.space.sm};
  border: 1px solid
    ${({ theme, $secundario }) => ($secundario ? theme.colors.border : 'transparent')};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: ${({ theme }) => `${theme.space.sm} ${theme.space.lg}`};
  background: ${({ theme, $peligro, $secundario }) =>
    $peligro ? theme.colors.danger : $secundario ? 'transparent' : theme.colors.primary};
  color: ${({ theme, $peligro, $secundario }) =>
    $peligro ? theme.colors.surface : $secundario ? theme.colors.text : theme.colors.surface};
  font-family: inherit;
  font-size: ${({ theme }) => theme.font.sizes.md};
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;

  &:hover:not(:disabled) {
    background: ${({ theme, $peligro, $secundario }) =>
      $peligro
        ? theme.colors.danger
        : $secundario
          ? theme.colors.bg
          : theme.colors.primaryDark};
    border-color: ${({ theme, $peligro, $secundario }) =>
      $peligro ? theme.colors.danger : $secundario ? theme.colors.primary : 'transparent'};
    color: ${({ theme, $peligro, $secundario }) =>
      $peligro ? theme.colors.surface : $secundario ? theme.colors.primary : theme.colors.surface};
    filter: ${({ $peligro }) => ($peligro ? 'brightness(0.9)' : 'none')};
  }

  &:disabled {
    opacity: 0.6;
    cursor: default;
  }
`
