import styled from '@emotion/styled'
import type { Usuario } from '../types/api'
import { EnlaceBoton } from './EnlaceBoton'
import { Icono } from './Icono'
import { RolUsuario } from './RolUsuario'

const Etiqueta = styled.p`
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

const Cabecera = styled.header`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space.lg};

  @media (max-width: 700px) {
    flex-direction: column;
  }
`

const Identidad = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.space.sm};
`

const Titulo = styled.h1`
  margin: 0;
  font-family: ${({ theme }) => theme.font.heading};
  font-size: ${({ theme }) => theme.font.sizes.xxl};
  font-weight: 600;
`

const Texto = styled.p`
  max-width: 62ch;
  margin: ${({ theme }) => `${theme.space.sm} 0 0`};
  color: ${({ theme }) => theme.colors.muted};
  line-height: 1.6;
`

type Props = {
  username: string
  rol: Usuario['role']
}

export function CabeceraPanel({ username, rol }: Props) {
  return (
    <>
      <Etiqueta>
        <Icono nombre="panel" tamano={16} />
        Panel de inicio
      </Etiqueta>
      <Cabecera>
        <div>
          <Identidad>
            <Titulo>Hola, {username}</Titulo>
            <RolUsuario rol={rol} />
          </Identidad>
          <Texto>
            Este es el resumen de la biblioteca. Desde aquí puedes explorar el catálogo y
            gestionar la información.
          </Texto>
        </div>
        <EnlaceBoton to="/catalogo">
          <Icono nombre="libro" tamano={18} />
          Explorar catálogo
        </EnlaceBoton>
      </Cabecera>
    </>
  )
}
