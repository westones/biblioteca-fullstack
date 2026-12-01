import styled from '@emotion/styled'
import { CierrePublico } from '../components/CierrePublico'
import { Contenedor } from '../components/Contenedor'
import { Hero } from '../components/Hero'
import { IndiceCatalogo } from '../components/IndiceCatalogo'
import { SeccionLibros } from '../components/SeccionLibros'
import { useGet } from '../hooks/useGet'
import { GENEROS, type Libro, type Listado } from '../types/api'

const Pagina = styled.main`
  padding-bottom: ${({ theme }) => theme.space.xxl};
`

export function InicioPublico() {
  const { data, loading, error } = useGet<Listado<Libro>>('/libros?limit=5')
  const { data: disponibles, loading: cargandoDisponibles } = useGet<Listado<Libro>>(
    '/libros?disponible=true&limit=1',
  )

  const total = data?.meta.total
  const totalDisponibles = disponibles?.meta.total
  const libros = data?.data ?? []

  const items = [
    {
      icono: 'libro' as const,
      valor: loading || total === undefined ? '…' : String(total),
      etiqueta: 'Títulos en catálogo',
    },
    {
      icono: 'disponible' as const,
      valor:
        cargandoDisponibles || totalDisponibles === undefined
          ? '…'
          : String(totalDisponibles),
      etiqueta: 'Disponibles ahora',
    },
    {
      icono: 'genero' as const,
      valor: String(GENEROS.length),
      etiqueta: 'Géneros para explorar',
    },
  ]

  return (
    <Pagina>
      <Contenedor>
        <Hero destacado={libros[0]} cargando={loading} />

        <IndiceCatalogo items={items} />

        <SeccionLibros
          titulo="Para empezar a leer"
          libros={libros.slice(1)}
          loading={loading}
          error={error}
          enlace="/catalogo"
          textoEnlace="Ver catálogo completo"
          vacio="El catálogo está creciendo."
        />

        <CierrePublico />
      </Contenedor>
    </Pagina>
  )
}
