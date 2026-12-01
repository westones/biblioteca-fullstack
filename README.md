# Biblioteca

Proyecto de DAW: una API REST para gestionar libros, socios y préstamos, y su cliente web.

- `server/`: API con Node, Express, Mongoose y MongoDB. Incluye autenticación con JWT,
  validación, tests y documentación Swagger.
- `client/`: interfaz con React, TypeScript y Vite. Consume la API y usa la cookie de sesión.

## Requisitos

- Node 20.19 o superior.
- MongoDB (Atlas o local). El borrado en cascada usa transacciones, así que necesita un
  replica set; Atlas ya lo es.

## Arrancar el servidor

```bash
cd server
cp .env.example .env
npm install
npm run dev
```

Hay que editar `MONGODB_URI` y `JWT_SECRET` en el `.env`. El servidor queda en
`http://localhost:3000` y la documentación en `http://localhost:3000/docs`.

## Arrancar el cliente

```bash
cd client
cp .env.example .env
npm install
npm run dev
```

La aplicación queda en `http://localhost:5173`. El `.env` del cliente solo contiene
`VITE_API_URL`; si no se crea, apunta a `http://localhost:3000`.

También se pueden lanzar los dos desde la raíz, cada uno en su terminal:

```bash
npm run dev:server
npm run dev:client
```

## Usuarios de prueba

El seed de la base de datos no crea usuarios. Se puede registrar uno con
`POST /api/auth/register` o usar los que ya existen en Atlas:

| Rol | Correo | Contraseña |
| --- | --- | --- |
| Lector | `alumno@biblioteca.local` | `Biblioteca2026` |
| Administrador | `profesor@biblioteca.test` | `Biblioteca123` |

La portada, el catálogo y el panel están disponibles para cualquier usuario con sesión. La
sección de socios es solo para administración. Si la cuenta de administración no existe en otra
base, se crea o promueve desde `server/` con:

```bash
ADMIN_USERNAME=profesor \
ADMIN_EMAIL=profesor@biblioteca.test \
ADMIN_PASSWORD=Biblioteca123 \
npm run crear-admin
```

## Tests

```bash
cd server
npm test
npm run test:coverage
```

El cliente se comprueba con:

```bash
cd client
npm run build
npm run lint
```

## Documentación

- API: Swagger en `/docs` y la explicación completa en `server/README.md`.
- Cliente: `client/README.md`.

## Notas de despliegue

- En producción, `VITE_API_URL` debe apuntar a la URL pública de la API y esa URL tiene
  que estar en `CORS_ORIGINS` del servidor.
- La cookie del JWT usa `sameSite: 'strict'`. Si el cliente y la API quedan en dominios
  distintos, la cookie no se envía; conviene servirlos bajo el mismo dominio o ajustar
  la configuración de la cookie.
