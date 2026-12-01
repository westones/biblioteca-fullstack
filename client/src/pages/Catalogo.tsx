import styled from '@emotion/styled'
import { useState } from 'react'
import { Aviso } from '../components/Aviso'
import { Buscador } from '../components/Buscador'
import {
  CabeceraCatalogo,
  DescripcionCatalogo,
  EtiquetaCatalogo,
  TituloCatalogo,
} from '../components/CabeceraCatalogo'
import { Contador } from '../components/CabeceraListado'
import { Contenedor } from '../components/Contenedor'
import { GridLibros } from '../components/GridLibros'
import { Icono } from '../components/Icono'
import { LibroCard } from '../components/LibroCard'
import { Paginacion } from '../components/Paginacion'
import { Texto } from '../components/Texto'
import { Vacio } from '../components/Vacio'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import { useGet } from '../hooks/useGet'
import type { Libro, Listado } from '../types/api'

const Pagina = styled.main`
  padding-top: ${({ theme }) => theme.space.xxl};
  padding-bottom: ${({ theme }) => theme.space.xxl};
`

const Barra = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space.md};
  margin-bottom: ${({ theme }) => theme.space.md};

  @media (max-width: 640px) {
    align-items: flex-start;
    flex-direction: column;
  }
`

export function Catalogo() {
  const [texto, setTexto] = useState('')
  const [pagina, setPagina] = useState(1)
  const busqueda = useDebouncedValue(texto, 400)

  const params = new URLSearchParams({ page: String(pagina), limit: '12' })
  if (busqueda) params.set('q', busqueda)
  const { data, loading, error } = useGet<Listado<Libro>>(`/libros?${params.toString()}`)

  const libros = data?.data ?? []
  const meta = data?.meta

  const cambiarBusqueda = (valor: string) => {
    setTexto(valor)
    setPagina(1)
  }

  const cambiarPagina = (nueva: number) => {
    setPagina(nueva)
    window.scrollTo({ top: 0 })
  }

  return (
    <Pagina>
      <Contenedor>
        <CabeceraCatalogo>
          <EtiquetaCatalogo>
            <Icono nombre="biblioteca" tamano={16} />
            Catálogo
          </EtiquetaCatalogo>
          <TituloCatalogo>Encuentra tu próxima lectura</TituloCatalogo>
          <DescripcionCatalogo>
            Todos los títulos de la biblioteca, con su disponibilidad actualizada. Busca por
            título y recorre el catálogo completo.
          </DescripcionCatalogo>
        </CabeceraCatalogo>

        <Barra>
          <Buscador
            etiqueta="Buscar por título"
            valor={texto}
            onChange={cambiarBusqueda}
            placeholder="Ej.: Cien años de soledad"
          />
          {!loading && !error && meta && meta.total > 0 && (
            <Contador>
              Mostrando {libros.length} de {meta.total} {meta.total === 1 ? 'libro' : 'libros'}
            </Contador>
          )}
        </Barra>

        {loading && <Texto>Cargando catálogo…</Texto>}
        {error && <Aviso>No se pudo cargar el catálogo: {error}</Aviso>}

        {!loading && !error && libros.length === 0 && (
          <Vacio>
            {busqueda
              ? `No hay libros que coincidan con «${busqueda}».`
              : 'Todavía no hay libros cargados en el catálogo.'}
          </Vacio>
        )}

        {!loading && !error && libros.length > 0 && meta && (
          <>
            <GridLibros>
              {libros.map((libro) => (
                <LibroCard key={libro._id} libro={libro} />
              ))}
            </GridLibros>
            <Paginacion
              pagina={meta.page}
              totalPaginas={meta.totalPages}
              hayAnterior={meta.hasPrev}
              haySiguiente={meta.hasNext}
              cambiando={loading}
              onCambiar={cambiarPagina}
            />
          </>
        )}
      </Contenedor>
    </Pagina>
  )
}
