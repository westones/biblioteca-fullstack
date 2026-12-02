import { useState } from 'react'
import { Acciones } from '../components/Acciones'
import { Aviso } from '../components/Aviso'
import { Buscador } from '../components/Buscador'
import { Cabecera, Contador } from '../components/CabeceraListado'
import { DialogoConfirmacion } from '../components/DialogoConfirmacion'
import { EnlaceBoton } from '../components/EnlaceBoton'
import { Estado } from '../components/Estado'
import { Tabla, Td, Th } from '../components/Tabla'
import { Texto } from '../components/Texto'
import { TituloPagina } from '../components/TituloPagina'
import { Vacio } from '../components/Vacio'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import { useGet } from '../hooks/useGet'
import { useMutation } from '../hooks/useMutation'
import { eliminarLibro } from '../services/libros'
import type { Libro, Listado } from '../types/api'

export function Libros() {
  const [texto, setTexto] = useState('')
  // El backend busca por título con ?q=; con el texto vacío vuelve el listado completo
  const busqueda = useDebouncedValue(texto, 400)
  const ruta = busqueda ? `/libros?q=${encodeURIComponent(busqueda)}` : '/libros'
  const { data, loading, error, recargar } = useGet<Listado<Libro>>(ruta)
  const { saving: borrando, error: errorBorrado, run } = useMutation()
  const [aEliminar, setAEliminar] = useState<Libro | null>(null)
  const libros = data?.data ?? []
  const total = data?.meta.total ?? 0

  const cancelar = () => {
    if (!borrando) setAEliminar(null)
  }

  const eliminar = async () => {
    if (!aEliminar) return

    try {
      await run(() => eliminarLibro(aEliminar._id))
      setAEliminar(null)
      recargar()
    } catch {
      setAEliminar(null)
    }
  }

  return (
    <section>
      <Cabecera>
        <div>
          <TituloPagina>Libros</TituloPagina>
          {!loading && !error && libros.length > 0 && (
            <Contador>
              Mostrando {libros.length} de {total} {total === 1 ? 'libro' : 'libros'}
            </Contador>
          )}
        </div>
        <EnlaceBoton to="/libros/nuevo">Nuevo libro</EnlaceBoton>
      </Cabecera>

      <Buscador
        etiqueta="Buscar por título"
        valor={texto}
        onChange={setTexto}
        placeholder="Ej.: Cien años de soledad"
      />

      {loading && <Texto>Cargando libros…</Texto>}
      {error && <Aviso>No se pudieron cargar los libros: {error}</Aviso>}
      {errorBorrado && <Aviso role="alert">{errorBorrado}</Aviso>}

      {!loading && !error && libros.length === 0 && (
        <Vacio>
          {busqueda
            ? `No hay libros que coincidan con «${busqueda}».`
            : 'No hay libros cargados todavía.'}
        </Vacio>
      )}

      {!loading && !error && libros.length > 0 && (
        <Tabla>
          <thead>
            <tr>
              <Th>Título</Th>
              <Th>Autor</Th>
              <Th>Año</Th>
              <Th>Disponible</Th>
              <Th>Acciones</Th>
            </tr>
          </thead>
          <tbody>
            {libros.map((libro) => (
              <tr key={libro._id}>
                <Td>{libro.titulo}</Td>
                <Td>{libro.autor}</Td>
                <Td>{libro.anioPublicacion ?? '—'}</Td>
                <Td>
                  <Estado $si={libro.disponible}>
                    {libro.disponible ? 'Sí' : 'No'}
                  </Estado>
                </Td>
                <Td>
                  <Acciones
                    editar={`/libros/${libro._id}/editar`}
                    borrando={borrando && aEliminar?._id === libro._id}
                    onEliminar={() => setAEliminar(libro)}
                  />
                </Td>
              </tr>
            ))}
          </tbody>
        </Tabla>
      )}

      <DialogoConfirmacion
        abierto={aEliminar !== null}
        titulo="Eliminar libro"
        mensaje={
          aEliminar
            ? `¿Eliminar «${aEliminar.titulo}»? Esta acción no se puede deshacer.`
            : ''
        }
        confirmando={borrando}
        onCancelar={cancelar}
        onConfirmar={eliminar}
      />
    </section>
  )
}
