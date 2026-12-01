import styled from '@emotion/styled'
import { useAuth } from '../hooks/useAuth'
import { EnlaceBoton, EnlaceSecundario } from './EnlaceBoton'
import { Icono } from './Icono'

const Banda = styled.section`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space.lg};
  margin-top: ${({ theme }) => theme.space.xxl};
  padding: ${({ theme }) => `${theme.space.lg} 0`};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`

const Texto = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.space.md};
  min-width: 0;
`

const IconoCaja = styled.span`
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme }) => theme.colors.primarySoft};
  color: ${({ theme }) => theme.colors.primary};
`

const Titulo = styled.h2`
  margin: 0 0 ${({ theme }) => theme.space.xs};
  font-family: ${({ theme }) => theme.font.heading};
  font-size: ${({ theme }) => theme.font.sizes.xl};
  font-weight: 600;
`

const Parrafo = styled.p`
  max-width: 58ch;
  margin: 0;
  color: ${({ theme }) => theme.colors.muted};
  line-height: 1.6;
`

const Acciones = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.space.sm};
`

export function CierrePublico() {
  const { user } = useAuth()

  return (
    <Banda>
      <Texto>
        <IconoCaja>
          <Icono nombre="libro" tamano={22} />
        </IconoCaja>
        <div>
          <Titulo>{user ? 'Tu biblioteca te espera' : '¿Todavía no tienes cuenta?'}</Titulo>
          <Parrafo>
            {user
              ? 'Vuelve a tu panel para ver el resumen y seguir explorando el catálogo.'
              : 'Crea una cuenta para guardar tu sesión, ver tu perfil y gestionar la biblioteca.'}
          </Parrafo>
        </div>
      </Texto>
      <Acciones>
        {user ? (
          <EnlaceBoton to="/panel">
            <Icono nombre="panel" tamano={18} />
            Ir a mi panel
          </EnlaceBoton>
        ) : (
          <>
            <EnlaceBoton to="/registro">
              <Icono nombre="registro" tamano={18} />
              Crear cuenta
            </EnlaceBoton>
            <EnlaceSecundario to="/login">
              <Icono nombre="entrar" tamano={18} />
              Iniciar sesión
            </EnlaceSecundario>
          </>
        )}
      </Acciones>
    </Banda>
  )
}
