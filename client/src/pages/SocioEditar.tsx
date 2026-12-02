import { useNavigate, useParams } from 'react-router-dom'
import { Aviso } from '../components/Aviso'
import { FormularioSocio } from '../components/FormularioSocio'
import { Texto } from '../components/Texto'
import { TituloPagina } from '../components/TituloPagina'
import { Volver } from '../components/Volver'
import { useGet } from '../hooks/useGet'
import { useMutation } from '../hooks/useMutation'
import { actualizarSocio } from '../services/socios'
import type { DatosSocio, Socio } from '../types/api'

export function SocioEditar() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: socio, loading, error: errorCarga } = useGet<Socio>(`/socios/${id}`)
  const { saving, error, run } = useMutation()

  const guardar = async (datos: DatosSocio) => {
    if (!id) return

    try {
      await run(() => actualizarSocio(id, datos))
      navigate('/socios')
    } catch {
      // El hook ya dejó el mensaje para el formulario
    }
  }

  return (
    <section>
      <TituloPagina>Editar socio</TituloPagina>

      {loading && <Texto>Cargando socio…</Texto>}
      {errorCarga && <Aviso>No se pudo cargar el socio: {errorCarga}</Aviso>}

      {socio && (
        <>
          <Texto>Corrige lo que haga falta y guarda los cambios.</Texto>
          <FormularioSocio
            inicial={socio}
            enviando={saving}
            error={error}
            textoBoton="Guardar cambios"
            onGuardar={guardar}
          />
        </>
      )}

      <Volver to="/socios">Volver al listado</Volver>
    </section>
  )
}
