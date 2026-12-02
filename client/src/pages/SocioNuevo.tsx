import { useNavigate } from 'react-router-dom'
import { FormularioSocio } from '../components/FormularioSocio'
import { Texto } from '../components/Texto'
import { TituloPagina } from '../components/TituloPagina'
import { Volver } from '../components/Volver'
import { useMutation } from '../hooks/useMutation'
import { crearSocio } from '../services/socios'
import type { DatosSocio } from '../types/api'

export function SocioNuevo() {
  const navigate = useNavigate()
  const { saving, error, run } = useMutation()

  const guardar = async (datos: DatosSocio) => {
    try {
      await run(() => crearSocio(datos))
      navigate('/socios')
    } catch {
      // El hook ya dejó el mensaje para el formulario
    }
  }

  return (
    <section>
      <TituloPagina>Nuevo socio</TituloPagina>
      <Texto>Completa los datos. El nombre y el correo son obligatorios.</Texto>
      <FormularioSocio
        enviando={saving}
        error={error}
        textoBoton="Guardar socio"
        onGuardar={guardar}
      />
      <Volver to="/socios">Volver al listado</Volver>
    </section>
  )
}
