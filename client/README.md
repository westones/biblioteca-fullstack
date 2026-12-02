# Biblioteca — frontend

Cliente web de la biblioteca, hecho con React, TypeScript, React Router y Emotion. Consume la API
REST del repositorio (`server/`) para autenticación, libros y socios. Los iconos vienen de
`lucide-react`, la única dependencia extra y solo de presentación.

## Cómo ejecutarlo

```bash
npm install
npm run dev
```

La app queda en `http://localhost:5173`. El backend tiene que estar en `http://localhost:3000`.

## Páginas

### Abiertas

- `/`: portada con presentación, resumen del catálogo y accesos a login, registro y catálogo.
- `/catalogo`: catálogo público con portadas, búsqueda por título con debounce y paginación.
- `/login`: inicio de sesión.
- `/registro`: alta de una cuenta nueva; después de crearla inicia sesión sola.

### Privadas

- `/panel`: resumen de la biblioteca, accesos rápidos y últimos libros.
- `/libros`, `/libros/nuevo`, `/libros/:id/editar`: CRUD de libros.
- `/socios`, `/socios/nuevo`, `/socios/:id/editar`: CRUD de socios con búsqueda por nombre
  (**solo administración**).
- `/perfil`: datos del usuario autenticado.

El menú lateral muestra Socios únicamente cuando el usuario tiene rol `admin`. La ruta también está
protegida en el cliente, y el backend responde `401` sin sesión y `403` a un usuario que no sea
administrador.

## Hooks

- `useGet`: consulta GET con `loading`, `error`, `AbortController` y `recargar`.
- `useDebouncedValue`: retrasa 400 ms el texto de búsqueda antes de pedir el listado.
- `useMutation`: centraliza el estado de guardado y el error de las operaciones privadas. Lo usan
  los formularios de alta y edición y los borrados con confirmación.

## Cuentas de prueba

Con el backend levantado:

| Rol | Correo | Contraseña |
| --- | --- | --- |
| Lector | `alumno@biblioteca.local` | `Biblioteca2026` |
| Administrador | `profesor@biblioteca.test` | `Biblioteca123` |

El lector puede ver la portada, el catálogo, su panel y su perfil. El administrador suma la gestión
de socios. Si la cuenta de administración no existe, se puede crear o promover desde `server/` con:

```bash
ADMIN_USERNAME=profesor \
ADMIN_EMAIL=profesor@biblioteca.test \
ADMIN_PASSWORD=Biblioteca123 \
npm run crear-admin
```

## Portadas

Las portadas se piden a la API pública de [Open Library](https://openlibrary.org/dev/docs/api/covers):
primero por ISBN y, si el libro no tiene una portada válida, por título. Si la API no encuentra
nada, el componente dibuja una portada de respaldo con el título y el autor. Los libros del seed
tienen ISBN ficticios, así que la mayoría usa la búsqueda por título.

## API

El cliente HTTP apunta por defecto a `http://localhost:3000`. Para usar otra URL, se define
`VITE_API_URL` en un archivo `.env` en la raíz del proyecto.

## Comprobaciones

```bash
npm run build
npm run lint
```
