import styled from '@emotion/styled'
import { AccesosPanel } from '../components/AccesosPanel'
import { CabeceraPanel } from '../components/CabeceraPanel'
import { Estadistica } from '../components/Estadistica'
import { Estadisticas } from '../components/Estadisticas'
import { SeccionLibros } from '../components/SeccionLibros'
import { useAuth } from '../hooks/useAuth'
import { useGet } from '../hooks/useGet'
import { GENEROS, type Libro, type Listado } from '../types/api'

const Bloque = styled.section`
  margin-top: ${({ theme }) => theme.space.xxl};
`

export function Panel() {
  const { user } = useAuth()
  const { data, loading } = useGet<Listado<Libro>>('/libros?limit=1')
  const { data: disponibles, loading: cargandoDisponibles } = useGet<Listado<Libro>>(
    '/libros?disponible=true&limit=1',
  )
  const {
    data: destacados,
    loading: cargandoDestacados,
    error: errorDestacados,
  } = useGet<Listado<Libro>>('/libros?limit=4')

  if (!user) return null

  const total = data?.meta.total
  const totalDisponibles = disponibles?.meta.total

  return (
    <section>
      <CabeceraPanel username={user.username} rol={user.role} />

      <Bloque>
        <Estadisticas>
          <Estadistica
            etiqueta="Libros en catálogo"
            valor={loading || total === undefined ? '…' : String(total)}
            detalle="Títulos cargados"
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
      </Bloque>

      <Bloque>
        <AccesosPanel esAdmin={user.role === 'admin'} />
      </Bloque>

      <SeccionLibros
        titulo="Seguir explorando"
        libros={destacados?.data ?? []}
        loading={cargandoDestacados}
        error={errorDestacados}
        enlace="/catalogo"
        textoEnlace="Ver catálogo completo"
        vacio="Todavía no hay libros cargados."
      />
    </section>
  )
}
