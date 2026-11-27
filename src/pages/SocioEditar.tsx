import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Aviso } from '../components/Aviso'
import { FormularioSocio } from '../components/FormularioSocio'
import { Texto } from '../components/Texto'
import { TituloPagina } from '../components/TituloPagina'
import { Volver } from '../components/Volver'
import { useGet } from '../hooks/useGet'
import { actualizarSocio } from '../services/socios'
import type { DatosSocio, Socio } from '../types/api'

export function SocioEditar() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: socio, loading, error: errorCarga } = useGet<Socio>(`/socios/${id}`)
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const guardar = async (datos: DatosSocio) => {
    if (!id) return

    setEnviando(true)
    setError(null)

    try {
      await actualizarSocio(id, datos)
      navigate('/socios')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo guardar el socio')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <section>
      <TituloPagina>Editar socio</TituloPagina>

      {loading && <Texto>Cargando socio…</Texto>}
      {errorCarga && <Aviso>No se pudo cargar el socio: {errorCarga}</Aviso>}

      {socio && (
        <>
          <Texto>Corregí lo que haga falta y guardá los cambios.</Texto>
          <FormularioSocio
            inicial={socio}
            enviando={enviando}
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
