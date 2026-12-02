import { useNavigate } from 'react-router-dom'
import { FormularioLibro } from '../components/FormularioLibro'
import { Texto } from '../components/Texto'
import { TituloPagina } from '../components/TituloPagina'
import { Volver } from '../components/Volver'
import { useMutation } from '../hooks/useMutation'
import { crearLibro } from '../services/libros'
import type { DatosLibro } from '../types/api'

export function LibroNuevo() {
  const navigate = useNavigate()
  const { saving, error, run } = useMutation()

  const guardar = async (datos: DatosLibro) => {
    try {
      await run(() => crearLibro(datos))
      navigate('/libros')
    } catch {
      // El hook ya dejó el mensaje para el formulario
    }
  }

  return (
    <section>
      <TituloPagina>Nuevo libro</TituloPagina>
      <Texto>Completa los datos. Solo el título y el autor son obligatorios.</Texto>
      <FormularioLibro
        enviando={saving}
        error={error}
        textoBoton="Guardar libro"
        onGuardar={guardar}
      />
      <Volver to="/libros">Volver al listado</Volver>
    </section>
  )
}
