import { useState } from 'react'

// Envuelve una operación privada y centraliza el estado de guardado y el error.
export function useMutation() {
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const run = async <T>(accion: () => Promise<T>) => {
    setSaving(true)
    setError(null)

    try {
      return await accion()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error inesperado')
      throw err
    } finally {
      setSaving(false)
    }
  }

  return { saving, error, run }
}
