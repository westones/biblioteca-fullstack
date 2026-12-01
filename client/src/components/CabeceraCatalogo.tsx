import styled from '@emotion/styled'

export const EtiquetaCatalogo = styled.p`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.xs};
  margin: 0 0 ${({ theme }) => theme.space.sm};
  color: ${({ theme }) => theme.colors.primary};
  font-family: ${({ theme }) => theme.font.mono};
  font-size: ${({ theme }) => theme.font.sizes.xs};
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`

export const TituloCatalogo = styled.h1`
  margin: 0;
  font-family: ${({ theme }) => theme.font.heading};
  font-size: ${({ theme }) => theme.font.sizes.xxl};
  font-weight: 600;
`

export const DescripcionCatalogo = styled.p`
  max-width: 62ch;
  margin: ${({ theme }) => `${theme.space.sm} 0 0`};
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font.sizes.lg};
  line-height: 1.6;
`

export const CabeceraCatalogo = styled.header`
  margin-bottom: ${({ theme }) => theme.space.lg};
`
