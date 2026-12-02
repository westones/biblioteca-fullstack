import { useNavigate, useParams } from 'react-router-dom'
import { Aviso } from '../components/Aviso'
import { FormularioLibro } from '../components/FormularioLibro'
import { Texto } from '../components/Texto'
import { TituloPagina } from '../components/TituloPagina'
import { Volver } from '../components/Volver'
import { useGet } from '../hooks/useGet'
import { useMutation } from '../hooks/useMutation'
import { actualizarLibro } from '../services/libros'
import type { DatosLibro, Libro } from '../types/api'

export function LibroEditar() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: libro, loading, error: errorCarga } = useGet<Libro>(`/libros/${id}`)
  const { saving, error, run } = useMutation()

  const guardar = async (datos: DatosLibro) => {
    if (!id) return

    try {
      await run(() => actualizarLibro(id, datos))
      navigate('/libros')
    } catch {
      // El hook ya dejó el mensaje para el formulario
    }
  }

  return (
    <section>
      <TituloPagina>Editar libro</TituloPagina>

      {loading && <Texto>Cargando libro…</Texto>}
      {errorCarga && <Aviso>No se pudo cargar el libro: {errorCarga}</Aviso>}

      {libro && (
        <>
          <Texto>Corrige lo que haga falta y guarda los cambios.</Texto>
          <FormularioLibro
            inicial={libro}
            enviando={saving}
            error={error}
            textoBoton="Guardar cambios"
            onGuardar={guardar}
          />
        </>
      )}

      <Volver to="/libros">Volver al listado</Volver>
    </section>
  )
}
