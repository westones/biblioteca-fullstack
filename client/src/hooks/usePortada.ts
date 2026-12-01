import { useEffect, useState } from 'react'
import { buscarPortada, esIsbnUsable, portadaPorIsbn } from '../services/portadas'
import type { Libro } from '../types/api'

type Origen = 'isbn' | 'titulo' | 'fallback'

// Intenta primero por ISBN; si no hay portada, busca por título y si falla deja el respaldo.
export function usePortada(libro: Libro) {
  const [origen, setOrigen] = useState<Origen>(() =>
    esIsbnUsable(libro.isbn) ? 'isbn' : 'titulo',
  )
  const [url, setUrl] = useState<string | null>(() =>
    esIsbnUsable(libro.isbn) ? portadaPorIsbn(libro.isbn as string) : null,
  )

  useEffect(() => {
    if (origen !== 'titulo' || url) return

    let activo = true

    buscarPortada(libro.titulo)
      .then((encontrada) => {
        if (!activo) return
        if (encontrada) setUrl(encontrada)
        else setOrigen('fallback')
      })
      .catch(() => {
        if (activo) setOrigen('fallback')
      })

    return () => {
      activo = false
    }
  }, [origen, url, libro.titulo])

  const onError = () => {
    setUrl(null)
    setOrigen((previo) => (previo === 'isbn' ? 'titulo' : 'fallback'))
  }

  return { url, onError }
}
