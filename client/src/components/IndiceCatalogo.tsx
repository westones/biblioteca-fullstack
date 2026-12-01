import styled from '@emotion/styled'
import { Icono, type NombreIcono } from './Icono'

type Item = {
  icono: NombreIcono
  valor: string
  etiqueta: string
}

const Barra = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`

const Item = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space.sm};
  padding: ${({ theme }) => `${theme.space.lg} ${theme.space.md}`};

  & + & {
    border-left: 1px solid ${({ theme }) => theme.colors.border};
  }

  @media (max-width: 640px) {
    padding: ${({ theme }) => `${theme.space.md} 0`};

    & + & {
      border-top: 1px solid ${({ theme }) => theme.colors.border};
      border-left: none;
    }
  }
`

const IconoCaja = styled.span`
  display: flex;
  color: ${({ theme }) => theme.colors.primary};
`

const Datos = styled.div`
  display: flex;
  flex-direction: column;
`

const Valor = styled.span`
  font-family: ${({ theme }) => theme.font.heading};
  font-size: ${({ theme }) => theme.font.sizes.xxl};
  font-weight: 600;
  line-height: 1;
`

const Etiqueta = styled.span`
  margin-top: ${({ theme }) => theme.space.xs};
  color: ${({ theme }) => theme.colors.muted};
  font-family: ${({ theme }) => theme.font.mono};
  font-size: ${({ theme }) => theme.font.sizes.xs};
  letter-spacing: 0.06em;
  text-transform: uppercase;
`

export function IndiceCatalogo({ items }: { items: Item[] }) {
  return (
    <Barra>
      {items.map((item) => (
        <Item key={item.etiqueta}>
          <IconoCaja>
            <Icono nombre={item.icono} tamano={20} />
          </IconoCaja>
          <Datos>
            <Valor>{item.valor}</Valor>
            <Etiqueta>{item.etiqueta}</Etiqueta>
          </Datos>
        </Item>
      ))}
    </Barra>
  )
}
