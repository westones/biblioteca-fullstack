import styled from '@emotion/styled'
import { Campo } from './Campo'

const Contenedor = styled.div`
  max-width: 380px;
  margin: ${({ theme }) => `${theme.space.md} 0`};
`

type Props = {
  etiqueta: string
  valor: string
  onChange: (valor: string) => void
  placeholder?: string
}

// Campo de búsqueda que filtra mientras se escribe
export function Buscador({ etiqueta, valor, onChange, placeholder }: Props) {
  return (
    <Contenedor>
      <Campo etiqueta={etiqueta} valor={valor} onChange={onChange} placeholder={placeholder} />
    </Contenedor>
  )
}
