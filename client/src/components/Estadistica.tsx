import styled from '@emotion/styled'

const Caja = styled.article`
  padding: ${({ theme }) => theme.space.lg};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  box-shadow: ${({ theme }) => theme.shadow.sm};
`

const Valor = styled.p`
  margin: 0 0 ${({ theme }) => theme.space.xs};
  font-family: ${({ theme }) => theme.font.heading};
  font-size: ${({ theme }) => theme.font.sizes.xxl};
  font-weight: 600;
  line-height: 1;
`

const Etiqueta = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.font.sizes.sm};
  font-weight: 600;
`

const Detalle = styled.p`
  margin: ${({ theme }) => `${theme.space.xs} 0 0`};
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font.sizes.xs};
`

type Props = {
  etiqueta: string
  valor: string
  detalle?: string
}

export function Estadistica({ etiqueta, valor, detalle }: Props) {
  return (
    <Caja>
      <Valor>{valor}</Valor>
      <Etiqueta>{etiqueta}</Etiqueta>
      {detalle && <Detalle>{detalle}</Detalle>}
    </Caja>
  )
}
