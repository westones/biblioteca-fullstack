import styled from '@emotion/styled'
import { useAuth } from '../hooks/useAuth'
import { useGet } from '../hooks/useGet'
import type { Libro, Listado } from '../types/api'
import { GENEROS } from '../types/api'
import { Contenedor } from '../components/Contenedor'
import { EnlaceBoton } from '../components/EnlaceBoton'
import { Estadistica } from '../components/Estadistica'
import { Estadisticas } from '../components/Estadisticas'
import { Hero } from '../components/Hero'
import { SeccionLibros } from '../components/SeccionLibros'

const Pagina = styled.main`
  padding-bottom: ${({ theme }) => theme.space.xxl};
`

const Resumen = styled.div`
  margin-bottom: ${({ theme }) => theme.space.xl};
`

const Cta = styled.section`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space.lg};
  margin-top: ${({ theme }) => theme.space.xxl};
  padding: ${({ theme }) => theme.space.xl};
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.colors.primaryDark};
  color: ${({ theme }) => theme.colors.surface};
`

const CtaTitulo = styled.h2`
  margin: 0 0 ${({ theme }) => theme.space.xs};
  font-family: ${({ theme }) => theme.font.heading};
  font-size: ${({ theme }) => theme.font.sizes.xl};
  font-weight: 600;
`

const CtaTexto = styled.p`
  max-width: 52ch;
  margin: 0;
  opacity: 0.78;
  line-height: 1.6;
`

const Acciones = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.space.sm};
`

const BotonClaro = styled(EnlaceBoton)`
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.primaryDark};

  &:hover {
    background: ${({ theme }) => theme.colors.primarySoft};
    color: ${({ theme }) => theme.colors.primaryDark};
  }
`

const BotonBorde = styled(EnlaceBoton)`
  border-color: rgba(255, 255, 255, 0.45);
  color: ${({ theme }) => theme.colors.surface};

  &:hover {
    border-color: ${({ theme }) => theme.colors.surface};
    background: transparent;
    color: ${({ theme }) => theme.colors.surface};
  }
`

export function InicioPublico() {
  const { user } = useAuth()
  const { data, loading, error } = useGet<Listado<Libro>>('/libros?limit=4')
  const { data: disponibles, loading: cargandoDisponibles } = useGet<Listado<Libro>>(
    '/libros?disponible=true&limit=1',
  )

  const total = data?.meta.total
  const totalDisponibles = disponibles?.meta.total

  return (
    <Pagina>
      <Contenedor>
        <Hero />

        <Resumen>
          <Estadisticas>
            <Estadistica
              etiqueta="Libros en catálogo"
              valor={loading || total === undefined ? '…' : String(total)}
              detalle="Títulos cargados en la biblioteca"
            />
            <Estadistica
              etiqueta="Disponibles ahora"
              valor={
                cargandoDisponibles || totalDisponibles === undefined
                  ? '…'
                  : String(totalDisponibles)
              }
              detalle="Listos para prestar"
            />
            <Estadistica
              etiqueta="Géneros"
              valor={String(GENEROS.length)}
              detalle="Para elegir tu próxima lectura"
            />
          </Estadisticas>
        </Resumen>

        <SeccionLibros
          titulo="Una muestra del catálogo"
          libros={data?.data ?? []}
          loading={loading}
          error={error}
          enlace="/catalogo"
          textoEnlace="Ver catálogo completo"
          vacio="Todavía no hay libros cargados."
        />

        <Cta>
          <div>
            <CtaTitulo>{user ? 'Tu biblioteca te espera' : '¿Todavía no tenés cuenta?'}</CtaTitulo>
            <CtaTexto>
              {user
                ? 'Volvé a tu panel para ver el resumen y seguir explorando el catálogo.'
                : 'Creá una cuenta para guardar tu sesión, ver tu perfil y gestionar la biblioteca.'}
            </CtaTexto>
          </div>
          <Acciones>
            {user ? (
              <BotonClaro to="/panel">Ir a mi panel</BotonClaro>
            ) : (
              <>
                <BotonClaro to="/registro">Crear cuenta</BotonClaro>
                <BotonBorde to="/login">Iniciar sesión</BotonBorde>
              </>
            )}
          </Acciones>
        </Cta>
      </Contenedor>
    </Pagina>
  )
}
