import styled from '@emotion/styled'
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
import { eliminarSocio } from '../services/socios'
import type { Listado, Socio } from '../types/api'

// El backend guarda el tipo en minúsculas; en pantalla queda mejor capitalizado
const Tipo = styled.span`
  text-transform: capitalize;
`

export function Socios() {
  const [texto, setTexto] = useState('')
  const busqueda = useDebouncedValue(texto, 400)
  const ruta = busqueda ? `/socios?q=${encodeURIComponent(busqueda)}` : '/socios'
  const { data, loading, error, recargar } = useGet<Listado<Socio>>(ruta)
  const { saving: borrando, error: errorBorrado, run } = useMutation()
  const [aEliminar, setAEliminar] = useState<Socio | null>(null)
  const socios = data?.data ?? []
  const total = data?.meta.total ?? 0

  const cancelar = () => {
    if (!borrando) setAEliminar(null)
  }

  const eliminar = async () => {
    if (!aEliminar) return

    try {
      await run(() => eliminarSocio(aEliminar._id))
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
          <TituloPagina>Socios</TituloPagina>
          {!loading && !error && socios.length > 0 && (
            <Contador>
              Mostrando {socios.length} de {total} {total === 1 ? 'socio' : 'socios'}
            </Contador>
          )}
        </div>
        <EnlaceBoton to="/socios/nuevo">Nuevo socio</EnlaceBoton>
      </Cabecera>

      <Buscador
        etiqueta="Buscar por nombre"
        valor={texto}
        onChange={setTexto}
        placeholder="Ej.: Marta"
      />

      {loading && <Texto>Cargando socios…</Texto>}
      {error && <Aviso>No se pudieron cargar los socios: {error}</Aviso>}
      {errorBorrado && <Aviso role="alert">{errorBorrado}</Aviso>}

      {!loading && !error && socios.length === 0 && (
        <Vacio>
          {busqueda
            ? `No hay socios que coincidan con «${busqueda}».`
            : 'No hay socios cargados todavía.'}
        </Vacio>
      )}

      {!loading && !error && socios.length > 0 && (
        <Tabla>
          <thead>
            <tr>
              <Th>Nombre</Th>
              <Th>Apellidos</Th>
              <Th>Correo</Th>
              <Th>Tipo</Th>
              <Th>Activo</Th>
              <Th>Acciones</Th>
            </tr>
          </thead>
          <tbody>
            {socios.map((socio) => (
              <tr key={socio._id}>
                <Td>{socio.nombre}</Td>
                <Td>{socio.apellidos ?? '—'}</Td>
                <Td>{socio.email}</Td>
                <Td>
                  <Tipo>{socio.tipo}</Tipo>
                </Td>
                <Td>
                  <Estado $si={socio.activo}>{socio.activo ? 'Sí' : 'No'}</Estado>
                </Td>
                <Td>
                  <Acciones
                    editar={`/socios/${socio._id}/editar`}
                    borrando={borrando && aEliminar?._id === socio._id}
                    onEliminar={() => setAEliminar(socio)}
                  />
                </Td>
              </tr>
            ))}
          </tbody>
        </Tabla>
      )}

      <DialogoConfirmacion
        abierto={aEliminar !== null}
        titulo="Eliminar socio"
        mensaje={
          aEliminar
            ? `¿Eliminar a «${aEliminar.nombre}${aEliminar.apellidos ? ` ${aEliminar.apellidos}` : ''}»? Esta acción no se puede deshacer.`
            : ''
        }
        confirmando={borrando}
        onCancelar={cancelar}
        onConfirmar={eliminar}
      />
    </section>
  )
}
