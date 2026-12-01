import styled from '@emotion/styled'
import { Icono, type NombreIcono } from './Icono'

const Etiqueta = styled.label`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space.xs};
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font.sizes.sm};
`

const Caja = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
`

const IconoCampo = styled.span`
  position: absolute;
  left: ${({ theme }) => theme.space.md};
  display: flex;
  color: ${({ theme }) => theme.colors.muted};
  pointer-events: none;
`

const Entrada = styled.input<{ $conIcono?: boolean }>`
  width: 100%;
  padding: ${({ theme }) => `${theme.space.sm} ${theme.space.md}`};
  padding-left: ${({ theme, $conIcono }) =>
    $conIcono ? `calc(${theme.space.md} + 28px)` : theme.space.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  font-family: inherit;
  font-size: ${({ theme }) => theme.font.sizes.md};

  &:focus {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 1px;
  }
`

const Select = styled.select`
  width: 100%;
  padding: ${({ theme }) => `${theme.space.sm} ${theme.space.md}`};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  font-family: inherit;
  font-size: ${({ theme }) => theme.font.sizes.md};

  &:focus {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 1px;
  }
`

type Props = {
  etiqueta: string
  valor: string
  onChange: (valor: string) => void
  type?: 'text' | 'number' | 'date' | 'email' | 'tel' | 'password'
  placeholder?: string
  opciones?: string[]
  disabled?: boolean
  autoComplete?: string
  requerido?: boolean
  icono?: NombreIcono
}

// Si recibe opciones se pinta un select; si no, un input, con icono opcional.
export function Campo({
  etiqueta,
  valor,
  onChange,
  type = 'text',
  placeholder,
  opciones,
  disabled,
  autoComplete,
  requerido,
  icono,
}: Props) {
  return (
    <Etiqueta>
      {etiqueta}
      {opciones ? (
        <Select
          value={valor}
          onChange={(event) => onChange(event.target.value)}
          disabled={disabled}
          required={requerido}
        >
          <option value="">Sin especificar</option>
          {opciones.map((opcion) => (
            <option key={opcion} value={opcion}>
              {opcion}
            </option>
          ))}
        </Select>
      ) : (
        <Caja>
          {icono && (
            <IconoCampo>
              <Icono nombre={icono} tamano={18} />
            </IconoCampo>
          )}
          <Entrada
            $conIcono={Boolean(icono)}
            type={type}
            value={valor}
            onChange={(event) => onChange(event.target.value)}
            placeholder={placeholder}
            disabled={disabled}
            autoComplete={autoComplete}
            required={requerido}
          />
        </Caja>
      )}
    </Etiqueta>
  )
}
