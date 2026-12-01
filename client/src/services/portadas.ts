const OPEN_LIBRARY = 'https://openlibrary.org'
const PORTADAS = 'https://covers.openlibrary.org'

// El seed genera ISBN 9780000000000 + i, que no existen en Open Library.
const ISBN_DEL_SEED = '9780000000'

const cache = new Map<string, string | null>()
const pendientes = new Map<string, Promise<string | null>>()

export function esIsbnUsable(isbn?: string) {
  if (!isbn) return false
  const limpio = isbn.replace(/-/g, '')
  return /^(\d{9}[\dXx]|\d{13})$/.test(limpio) && !limpio.startsWith(ISBN_DEL_SEED)
}

export function portadaPorIsbn(isbn: string) {
  return `${PORTADAS}/b/isbn/${isbn.replace(/-/g, '')}-M.jpg?default=false`
}

// Busca una portada por título y guarda el resultado para no repetir la petición.
export function buscarPortada(titulo: string): Promise<string | null> {
  const clave = titulo.trim().toLowerCase()
  if (!clave) return Promise.resolve(null)
  if (cache.has(clave)) return Promise.resolve(cache.get(clave) ?? null)

  const pendiente = pendientes.get(clave)
  if (pendiente) return pendiente

  const params = new URLSearchParams({
    title: titulo.trim(),
    limit: '1',
    fields: 'cover_i',
  })

  const promesa = fetch(`${OPEN_LIBRARY}/search.json?${params}`)
    .then((res) => (res.ok ? res.json() : null))
    .then((data: { docs?: { cover_i?: number }[] } | null) => {
      const id = data?.docs?.[0]?.cover_i
      const url = id ? `${PORTADAS}/b/id/${id}-M.jpg` : null
      cache.set(clave, url)
      return url
    })
    .catch(() => {
      cache.set(clave, null)
      return null
    })
    .finally(() => {
      pendientes.delete(clave)
    })

  pendientes.set(clave, promesa)
  return promesa
}
