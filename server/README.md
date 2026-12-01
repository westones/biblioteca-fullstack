# API REST de biblioteca con arquitectura MVC (Express + Mongoose)

API REST de una biblioteca con tres colecciones —**libros**, **socios** y **préstamos**—
organizada por capas para que cada archivo tenga una sola responsabilidad. Incluye
paginación, filtros dinámicos, validación de entrada, logging a fichero y borrado en
cascada con transacciones. También incluye seguridad básica: helmet, límite de payload,
rate limiting, autenticación con JWT y contraseñas cifradas con bcrypt.

Está escrita en JavaScript (ESM, `"type": "module"`) con **Node + Express 5 + Mongoose 9**.

---

## Requisitos

- **Node.js 20.19 o superior**.
- **MongoDB**, en Atlas o en local.
- Para el endpoint de **borrado en cascada se necesita un replica set**: MongoDB Atlas ya
  es un replica set; un `mongod` standalone local **no** soporta transacciones.

---

## Puesta en marcha

```bash
npm install
cp .env.example .env   # y edita MONGODB_URI y JWT_SECRET
npm run dev
```

El servidor queda escuchando en `http://localhost:3000` (o el `PORT` que definas).

> `JWT_SECRET` debe ser una clave larga y aleatoria (mínimo 32 caracteres). Puedes generarla
> con `openssl rand -hex 32`.

### Pruebas

```bash
npm test
```

Las suites de `test/*.test.js` son de integración y levantan un MongoDB en memoria con
`mongodb-memory-server`: no tocan Atlas, no necesitan el `.env` y borran sus datos al
terminar. Los tests usan `src/appTest.js`, la misma API sin helmet, CORS, logs ni rate limit
(infraestructura de transporte que no aporta nada en un test). Suite por recurso: `auth`,
`users`, `libros`, `socios` y `prestamos`, más `transporte` para payload, operadores y 404,
y `cascada` para el borrado con transacción (esta última usa un replica set en memoria).

Las suites de `test/unit/` no levantan la base de datos: prueban paginación, filtros,
esquemas de Mongoose, middlewares y servicios con mocks. En total son noventa casos.

Para medir la cobertura:

```bash
npm run test:coverage
```

La cobertura actual es del 98 % de líneas y el 87 % de ramas.

### Datos de prueba

```bash
npm run seed
```

> **Aviso:** el seed **VACÍA las colecciones** `libros`, `socios` y `prestamos` antes de
> insertar los datos de ejemplo (generados con `@faker-js/faker`). No lo ejecutes sobre una
> base con datos que quieras conservar. Por defecto inserta 200 libros, 200 socios y 300
> préstamos; puedes ajustar el número con la variable `SEED_COUNT`.

### Conexión con MongoDB Atlas

1. Sustituye `<db_password>` en `MONGODB_URI` por la contraseña del usuario de la base de datos.
2. Si la contraseña tiene caracteres especiales (`@ : / ? # [ ] %`), escríbelos codificados
   (por ejemplo `@` es `%40`).
3. El nombre de la base de datos va antes del `?` (aquí `biblioteca`). Si no lo pones,
   Mongoose usa una base llamada `test`.
4. En Atlas, en *Network Access*, tu IP tiene que estar permitida; si no, la conexión se
   queda esperando y falla por tiempo.

Para MongoDB en local: `mongodb://127.0.0.1:27017/biblioteca`.

---

## Variables de entorno

Definidas en `.env` (parte de `.env.example`):

| Variable | Descripción | Ejemplo |
| --- | --- | --- |
| `PORT` | Puerto HTTP del servidor | `3000` |
| `NODE_ENV` | Entorno (`development` / `production`) | `development` |
| `LOG_LEVEL` | Nivel de log de winston (`error`, `warn`, `info`, `http`, `verbose`, `debug`, `silly`) | `info` |
| `CORS_ORIGINS` | Orígenes permitidos por CORS, separados por comas | `http://localhost:5500,http://127.0.0.1:5500` |
| `JWT_SECRET` | Secreto para firmar los JWT (mínimo 32 caracteres) | `una_clave_larga_y_aleatoria` |
| `JWT_EXPIRES_IN` | Duración del token | `1h` |
| `MONGODB_URI` | Cadena de conexión de MongoDB | `mongodb+srv://user:pass@cluster/biblioteca` |

> Sin `MONGODB_URI` o sin `JWT_SECRET` (mínimo 32 caracteres) el proceso no arranca:
> `src/config/env.js` lanza un error al inicio. El archivo `.env` está en `.gitignore`:
> no lo subas nunca a git.

---

## Estructura

```
api-mvc-biblioteca/
├── .env.example
├── .gitignore                  # ignora node_modules, .env, logs/ y *.log
├── package.json
├── README.md
├── frontend/
│   ├── demo.html               # página de prueba de CORS (Live Server)
│   └── xss-demo.html           # demo de XSS (innerHTML vs textContent)
├── postman/
│   └── API-MVC-Biblioteca.postman_collection.json
├── static/
│   ├── favicon.png             # favicon de la página de documentación
│   └── css/swagger-custom.css  # ajustes de Swagger UI
├── test/
│   ├── helpers/                # entorno, MongoDB en memoria y usuarios de prueba
│   ├── auth.test.js            # registro, login, perfil y logout
│   ├── users.test.js           # CRUD de usuarios y roles
│   ├── libros.test.js          # CRUD, validación y paginación
│   ├── socios.test.js          # CRUD y código de socio
│   ├── prestamos.test.js       # creación y listado con populate
│   └── transporte.test.js      # payload 10 KB, operadores y 404
├── src/
│   ├── index.js                # Conecta con la BD y arranca el servidor
│   ├── app.js                  # Configura Express (helmet, CORS, parsers, rutas, errores)
│   ├── appTest.js              # La misma app sin la infraestructura de transporte
│   ├── config/
│   │   ├── env.js              # Lee y comprueba las variables de entorno
│   │   ├── db.js               # Conexión a MongoDB, eventos y sanitizeFilter
│   │   ├── logger.js           # Winston: access-fecha.log, error-fecha.log, combined-fecha.log
│   │   ├── cors.js             # CORS: localhost libre en desarrollo, lista blanca en producción
│   │   └── swagger.js          # Configuración de swagger-jsdoc
│   ├── docs/
│   │   └── schemas.yaml        # Esquemas OpenAPI (Libro, Socio, Prestamo, User...)
│   ├── models/                 # Esquemas de Mongoose (M)
│   │   ├── Libro.js
│   │   ├── Socio.js
│   │   ├── Prestamo.js
│   │   └── User.js             # Usuario, password cifrado y role
│   ├── controllers/            # Reciben la petición y responden (C)
│   │   ├── libroController.js
│   │   ├── socioController.js
│   │   ├── prestamoController.js
│   │   └── authController.js
│   ├── services/               # Hablan con la base de datos
│   │   ├── libroService.js
│   │   ├── socioService.js
│   │   ├── prestamoService.js
│   │   └── authService.js
│   ├── routes/                 # Qué URL llama a qué controlador
│   │   ├── index.js
│   │   ├── libroRoutes.js
│   │   ├── socioRoutes.js
│   │   ├── prestamoRoutes.js
│   │   ├── userRoutes.js
│   │   └── authRoutes.js
│   ├── middlewares/
│   │   ├── notFound.js         # 404 para rutas que no existen
│   │   ├── errorHandler.js     # Respuesta única para todos los errores
│   │   ├── validate.js         # Ejecuta los validadores y agrupa los errores
│   │   ├── requestLogger.js    # Registra cada petición en access-fecha.log
│   │   ├── auth.js             # authenticate y authorize (JWT)
│   │   ├── rateLimiter.js      # Límites global y de login (MongoStore)
│   │   ├── slowDownLimiter.js  # Retraso progresivo tras 50 peticiones
│   │   └── rejectOperators.js  # Rechaza $set, $unset, etc. en el body
│   ├── validators/             # Reglas de express-validator
│   │   ├── libroValidators.js
│   │   ├── socioValidators.js
│   │   ├── prestamoValidators.js
│   │   └── authValidators.js
│   ├── scripts/
│   │   ├── seed.js             # Rellena la base con datos de prueba (VACÍA antes)
│   │   └── slowdown.js         # Prueba de slow-down con peticiones seguidas
│   └── utils/
│       ├── ApiError.js         # Error con código HTTP
│       ├── asyncHandler.js     # Envuelve controladores async → next(err)
│       ├── buildFilters.js     # ?q= (texto) y filtros exactos por campo
│       └── pagination.js       # page/limit, meta, links y skip
```

En una API no hay vistas: la "V" del MVC es la respuesta JSON que envía el controlador.

### Cómo viaja una petición

`Postman → app.js → routes → controller → service → model → MongoDB`

La respuesta hace el camino de vuelta. Si algo falla, el error llega a `errorHandler`.

---

## Endpoints

Todos los bodies se aceptan como `x-www-form-urlencoded` (formato de Postman) o `application/json`.

> Los `GET` de libros son públicos. Los `GET` de socios y préstamos, y todos los `POST`,
> `PUT` y `DELETE`, requieren autenticación: cabecera `Authorization: Bearer <token>` o la
> cookie `token` que devuelve el login. Socios y préstamos además requieren rol `admin`.
> Se exceptúan `POST /api/auth/register` y `POST /api/auth/login`.

### Autenticación

| Método | URL | Body | Respuesta |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | `username`*, `email`*, `password`* | 201 `{ msg, user }` · 400 · 409 |
| POST | `/api/auth/login` | `email`*, `password`* | 200 `{ msg, token, user }` + cookie · 401 |
| POST | `/api/auth/logout` | — (protegido) | 200 `{ msg }` |
| GET | `/api/auth/profile` | — (protegido) | 200 `{ user }` · 401 |

La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula y un número.

### Libros

| Método | URL | Body / Query | Respuesta |
| --- | --- | --- | --- |
| GET | `/libros` | query: `page`, `limit`, `sort`, `q`, filtros | 200 `{ meta, links, data }` |
| GET | `/libros/:id` | — | 200 libro · 404 `{ msg }` · 400 `{ msg, errors }` si el id no es válido |
| POST | `/libros` | `titulo`*, `autor`*, `isbn`, `genero`, `anioPublicacion`, `paginas`, `disponible` | 201 `{ msg, libro }` · 400 `{ msg, errors: [{campo, mensaje}] }` |
| PUT | `/libros` | `id`*, `titulo`, `autor`, `isbn`, `genero`, `anioPublicacion`, `paginas`, `disponible` | 200 `{ msg, libro }` · 404 · 400 |
| DELETE | `/libros/:id` | — | 204 (sin cuerpo) · 404 `{ msg }` |
| DELETE | `/libros/:id/cascada` | — | 200 `{ msg, prestamosBorrados }` · 404 `{ msg }` |

### Socios (solo administración)

| Método | URL | Body / Query | Respuesta |
| --- | --- | --- | --- |
| GET | `/socios` | query: `page`, `limit`, `sort`, `q`, filtros | 200 `{ meta, links, data }` · 401 · 403 |
| GET | `/socios/:id` | — | 200 socio · 404 `{ msg }` · 400 `{ msg, errors }` |
| POST | `/socios` | `nombre`*, `email`*, `apellidos`, `telefono`, `fechaNacimiento`, `tipo`, `activo` | 201 `{ msg, socio }` · 400 |
| PUT | `/socios` | `id`*, `nombre`, `email`, `apellidos`, `telefono`, `fechaNacimiento`, `tipo`, `activo` | 200 `{ msg, socio }` · 404 · 400 |
| DELETE | `/socios/:id` | — | 204 (sin cuerpo) · 404 `{ msg }` |

> Los socios **no** tienen endpoint de cascada.

### Préstamos (solo administración)

| Método | URL | Body / Query | Respuesta |
| --- | --- | --- | --- |
| GET | `/prestamos` | query: `page`, `limit`, `sort`, filtros | 200 `{ meta, links, data }`, con `libro` y `socio` populados · 401 · 403 |
| POST | `/prestamos` | `libro`* (ObjectId), `socio`* (ObjectId) | 201 `{ msg, prestamo }` · 400 |

\* Campo obligatorio.

### Códigos de error comunes

| Código | Cuándo |
| --- | --- |
| 400 | Falta un campo obligatorio, formato inválido o el id no es un ObjectId válido |
| 401 | Falta el token o no es válido |
| 403 | El usuario está desactivado o no tiene permisos |
| 404 | La ruta o el recurso no existen (`{ msg }`) |
| 409 | Valor duplicado en un campo `unique` (por ejemplo `isbn` o `email`) |
| 413 | El cuerpo de la petición supera los 10 KB |
| 429 | Se ha superado el límite de peticiones |
| 500 | Error interno del servidor (`{ msg }`) |

Ruta desconocida → `404 { msg }`.

En **development** todas las respuestas de error incluyen también `stack` para depurar. En
**production** el `stack` no se envía nunca.

---

## Paginación y filtros

Los listados (`GET /libros`, `GET /socios`, `GET /prestamos`) devuelven un objeto paginado,
no un array:

```json
{
  "meta": {
    "total": 200,
    "page": 1,
    "limit": 5,
    "totalPages": 40,
    "hasPrev": false,
    "hasNext": true
  },
  "links": {
    "self": "/libros/?page=1&limit=5",
    "first": "/libros/?page=1&limit=5",
    "prev": null,
    "next": "/libros/?page=2&limit=5",
    "last": "/libros/?page=40&limit=5"
  },
  "data": [ /* ... */ ]
}
```

- **`page`**: número de página (por defecto `1`).
- **`limit`**: resultados por página (por defecto `20`, **máximo `100`**).
- **`sort`**: `asc` o `desc`. Ordena por el campo principal del recurso (`titulo` en libros,
  `nombre` en socios y `fechaPrestamo` en préstamos). Por defecto `asc`.
- **`q`**: busca la cadena en el campo de texto principal (`titulo` o `nombre`), sin distinguir
  mayúsculas.
- **Filtros exactos**: el resto de campos se comparan por valor exacto. Un valor de enum que
  no existe (`genero=inventado`) devuelve `total: 0`; un booleano o un año con formato inválido
  (`disponible=0`, `anioPublicacion=abc`) devuelve `400`.

Campos filtrables por recurso:

| Recurso | `q` busca en | Filtros exactos |
| --- | --- | --- |
| Libros | `titulo` | `genero`, `disponible`, `anioPublicacion` |
| Socios | `nombre` | `tipo`, `activo` |
| Préstamos | — | `libro`, `socio`, `devuelto` |

Ejemplos:

```
GET /libros?page=1&limit=5
GET /libros?q=quijote
GET /libros?genero=novela
GET /libros?disponible=true
GET /libros?sort=desc
GET /libros?genero=novela&sort=desc
GET /socios?tipo=estudiante&activo=true
GET /prestamos?devuelto=false
```

---

## Logging

El registro se hace con **winston** y se escribe en la carpeta `logs/`, con un fichero por
día:

| Fichero | Contenido |
| --- | --- |
| `logs/error-2026-10-22.log` | Solo los mensajes de nivel `error` (incluye stack de los 500). |
| `logs/combined-2026-10-22.log` | Todos los mensajes del logger principal, en cualquier nivel. |
| `logs/access-2026-10-22.log` | Solo las llamadas a la API, en JSON: `method`, `url`, `status`, `duracionMs`, `ip`, `userAgent` y `contentLength`. |

En `development` el logger principal también imprime por consola con color.

La carpeta `logs/` está en `.gitignore` porque son ficheros **generados en tiempo de
ejecución**: cambian en cada arranque, pueden crecer mucho y no aportan nada al repositorio.
Se recrea automáticamente al iniciar el servidor.

---

## CORS

Helmet va primero en `src/app.js` para que todas las respuestas, incluidas las de CORS y
preflight, lleven cabeceras de seguridad. CORS va después, antes de las rutas, para responder
a las peticiones `OPTIONS` (preflight).

- **Sin cabecera `Origin`** (Postman, `curl`, el propio servidor): siempre se permite.
- **En development**: se permite cualquier puerto de `http://localhost`.
- **En production**: solo los orígenes de `CORS_ORIGINS`.
- Un origen bloqueado responde `403 { msg: "Origen no permitido" }` y se registra un `warn`.

```dotenv
CORS_ORIGINS=http://127.0.0.1:5500,http://localhost:5500
```

> `127.0.0.1` no entra en la regla automática de `localhost`: si lo necesitas, añádelo a
> `CORS_ORIGINS`.

### Probarlo con `frontend/demo.html`

1. Abre `frontend/demo.html` con **Live Server** (sirve en el puerto `5500`).
2. Pulsa "Cargar libros" o "Cargar socios": la página hace `fetch` a la API y muestra el JSON.
3. En desarrollo funciona con `http://localhost:5500`; para `http://127.0.0.1:5500` añádelo a
   `CORS_ORIGINS` en el `.env` y reinicia el servidor.
4. Si Live Server sirve la raíz del proyecto, los ficheros de `logs/` pueden provocar recargas
   de la página. Sirve solo la carpeta `frontend/` o usa `.vscode/settings.json`, que ignora
   `logs/` y `*.log`.

---

## Seguridad

- **Helmet** añade cabeceras de seguridad: `X-Frame-Options: SAMEORIGIN`,
  `X-Content-Type-Options: nosniff`, `Strict-Transport-Security`, `Referrer-Policy`, etc.
  Como la API solo devuelve JSON, se desactivan CSP, COEP, CORP y COOP en `src/app.js`.
- **Límite de payload**: `express.json({ limit: '10kb' })` y el equivalente en
  `urlencoded`. Un body mayor responde `413`.
- **Rate limiting**: 100 peticiones cada 15 minutos por IP y 10 intentos de login cada
  15 minutos. Al superarlo responde `429`. Los contadores se guardan en MongoDB con
  `@sammaye/rate-limit-mongo` (colecciones `rateLimitsApi` y `rateLimitsLogin`), así que
  se comparten entre reinicios y procesos. `RATE_LIMIT_MAX` permite cambiar el límite global.
- **Slow-down**: a partir de 50 peticiones en 15 minutos, `express-slow-down` retrasa cada
  petición un segundo más que la anterior, hasta 10 segundos. `npm run slowdown` hace la
  prueba con 55 peticiones seguidas.
- **Autenticación**: `POST /api/auth/register` crea el usuario, `POST /api/auth/login`
  devuelve un JWT y lo guarda en una cookie `httpOnly` (`secure` en producción y
  `sameSite: 'strict'`). El token también se acepta como `Authorization: Bearer`.
- **Roles**: `authorize('admin')` protege todas las rutas de socios y el listado de préstamos
  (que expone datos del socio). Un usuario `user` recibe `403` aunque el cliente oculte la
  sección. El script `npm run crear-admin` crea o promueve una cuenta de administración sin
  cambiar su contraseña.
- **Contraseñas**: se cifran con `bcryptjs` en un hook `pre('save')` y el campo tiene
  `select: false`; nunca se devuelve en las respuestas.
- **Sanitización**: `express-validator` usa `trim`, `escape`, `normalizeEmail` y rechaza
  emails con `<`, `>`, `"` o `'`; `mongoose.set('sanitizeFilter', true)` bloquea operadores
  de Mongo y `buildFilters` solo acepta campos permitidos.
- **Operadores de actualización**: `src/middlewares/rejectOperators.js` rechaza `$set`,
  `$unset` y similares en el body con `400`. Así un `PUT` no puede saltarse el escape.
- **XSS**: demo en `frontend/xss-demo.html`. La API devuelve JSON y escapa los campos de texto
  validados; el frontend debe usar `textContent` en lugar de `innerHTML`.

### Probar la autenticación con curl

```bash
# Registrar un usuario
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"alumno","email":"alumno@test.local","password":"Password123"}'

# Iniciar sesión (guarda el token de la respuesta)
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"alumno@test.local","password":"Password123"}'

# Usar el token en una ruta protegida
curl -X POST http://localhost:3000/libros \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"titulo":"Libro de prueba","autor":"Alumno"}'
```

### Crear un administrador

Las rutas de socios necesitan un usuario con rol `admin`. El script no toca la contraseña de
una cuenta existente: solo le cambia el rol.

```bash
cd server
ADMIN_USERNAME=profesor \
ADMIN_EMAIL=profesor@biblioteca.test \
ADMIN_PASSWORD=Biblioteca123 \
npm run crear-admin
```

---

## Transacciones (borrado en cascada)

`DELETE /libros/:id/cascada` borra un libro **y todos sus préstamos** de forma atómica,
dentro de una **transacción** de MongoDB.

- Responde `200 { msg, prestamosBorrados }` con el número de préstamos eliminados.
- Si el libro no existe, responde `404 { msg }`.
- **Requiere un replica set.** MongoDB Atlas ya lo es; un `mongod` standalone local lanzará
  un error ("Transaction numbers are only allowed on a replica set member or mongos").
  Para probarlo en local, arranca el servidor como replica set de un solo nodo.

---

## Pruebas con Postman

Importa `postman/API-MVC-Biblioteca.postman_collection.json` en Postman (*Import*). La
colección trae la variable `baseUrl` (`http://localhost:3000`) y las carpetas **Auth**,
**Libros**, **Socios** y **Préstamos y cascada**. Los tests guardan los ids creados en
variables de colección (`libroId`, `socioId`, `cascadaLibroId`, `cascadaSocioId`) y el
token en `authToken`.

Ejecuta primero la carpeta **Auth**: `register` crea un usuario único, `login` guarda el
token y las peticiones de escritura lo usan con `Authorization: Bearer {{authToken}}`.
Después, las demás carpetas funcionan en orden: CREATE guarda el id y las siguientes lo
usan. La carpeta de préstamos crea un libro y un socio, un préstamo, y luego prueba el
borrado en cascada comprobando que el libro ya no existe (404).

---

## Documentación de la API (Swagger)

La API se documenta sola en **`/docs`** con `swagger-jsdoc` y `swagger-ui-express`. Con el
servidor arrancado (`npm run dev`), abre `http://localhost:3000/docs`.

- `src/config/swagger.js`: configura `swagger-jsdoc` (título, servidor, seguridad JWT) y le
  dice que lea los `@swagger` de `src/routes/*.js` y los esquemas de `src/docs/*.yaml`.
- `src/docs/schemas.yaml`: esquemas de los cuerpos y respuestas (Libro, Socio, Prestamo,
  User, Error, paginación, etc.).
- `src/routes/*.js`: cada ruta lleva su bloque `@swagger` con parámetros y respuestas.
- `static/`: favicon y CSS de la página (`/css/swagger-custom.css`). Se sirve con
  `express.static`.

Para probar endpoints protegidos: haz `POST /api/auth/login`, copia el `token`, pulsa
**Authorize** y pégalo tal cual (sin la palabra `Bearer`).

En **producción** (`NODE_ENV=production`) el botón *Try it out* solo aparece en las
operaciones `GET`, para no ensuciar la base de datos:

```js
supportedSubmitMethods: isProd ? ['get'] : ['get', 'post', 'put', 'delete'],
```

---

## Decisiones de diseño

- **`dotenv`**: las variables de entorno se cargan con `dotenv` (`import 'dotenv/config'`) en
  `src/config/env.js`.
- **`asyncHandler` para errores centralizados**: los controladores `async` se envuelven con
  `asyncHandler`, que redirige cualquier rechazo a `next(err)`; así el `errorHandler` es el
  único que decide el código y el cuerpo del error.
- **`DELETE` responde `204`**: borrado correcto sin cuerpo (antes devolvía un `200` con JSON).
- **`returnDocument: 'after'`**: en `findByIdAndUpdate` se usa `returnDocument: 'after'` +
  `runValidators: true` para devolver el documento ya modificado (equivale a `new: true`,
  obsoleto en Mongoose 9).
- **El `id` del PUT va en el body** (`id`, `titulo`, …) para mantener la misma forma que la
  colección de Postman del ejercicio original.
- **Paginación con `meta` + `links`**: `total`, `page`, `limit`, `totalPages`, `hasPrev`,
  `hasNext`, y enlaces `self`, `first`, `prev`, `next` y `last` que conservan los filtros.
- **Filtros simples y explícitos**: `?q=` busca en un campo de texto y el resto de campos se
  comparan por valor exacto. `utils/buildFilters.js` solo copia los campos permitidos, y
  `mongoose.set('sanitizeFilter', true)` añade una capa contra inyección NoSQL.
- **Validadores en `src/validators/`**: las rutas encadenan las reglas del endpoint, el
  middleware `validate` y el controlador. Las reglas usan `trim`, `escape`, `isLength`,
  `optional({ values: 'falsy' })`, `toInt` y `toBoolean`.
- **La query no se sanitiza con express-validator**: en Express 5 `req.query` se vuelve a
  parsear en cada acceso, así que `toInt()`/`toBoolean()` no persisten. La query se valida y
  se convierte en el servicio con `Number()` y comparaciones con `'true'`/`'false'`.
- **Los campos que no se envían en el PUT no se modifican**: Mongoose ignora los valores
  `undefined` en las actualizaciones.
- **Seguridad básica**: helmet para cabeceras, `express-rate-limit` para abusos, límite de
  payload de 10 KB, JWT con `jsonwebtoken`, contraseñas con `bcryptjs` y cookie `httpOnly`.
- **JWT sin estado**: `logout` guarda el token en la colección `tokenBlacklist` (con TTL),
  así que el token deja de valer de inmediato. Cada login lleva un `jti` distinto: cerrar
  una sesión no invalida las demás.
- **Escrituras protegidas**: `POST`, `PUT` y `DELETE` requieren token; los `GET` quedan
  públicos para poder consultar el catálogo sin iniciar sesión.
- **Operadores de Mongo en el body**: se rechazan antes de llegar al controlador. Un `PUT`
  solo acepta campos normales, no `$set` ni `$unset`.
- **Pruebas**: `npm test` ejecuta `node --test` sobre `test/*.test.js` y `test/unit/*.test.js`.
  Las de integración usan un MongoDB en memoria; las unitarias usan mocks y no tocan la base.
  Cubren autenticación, blacklist, roles, CRUD de los tres recursos, validación, paginación,
  códigos de error y el borrado en cascada con transacción.

---

## Alcance

> **Punto 6 (seguridad) implementado en su parte básica:** helmet, límite de payload,
> rate limiting, autenticación con JWT, contraseñas con bcrypt, sanitización y documento
> de XSS. La invalidación de tokens antes de su caducidad sí está: `logout` los guarda en
> `tokenBlacklist`. No se ha implementado un panel de administración.
>
> **Punto 7 (testing) implementado:** cinco suites con `node:test`, `supertest` y
> `mongodb-memory-server`, sobre `src/appTest.js`.
