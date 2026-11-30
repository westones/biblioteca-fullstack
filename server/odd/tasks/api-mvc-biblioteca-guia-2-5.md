# ODD — api-mvc-biblioteca: cumplir la guía (puntos 2 a 5)

> **Nota:** el punto 6 de seguridad se implementó después. Ver
> `odd/tasks/api-mvc-biblioteca-seguridad.md`.


## Objetivo
Completar en `api-mvc-biblioteca` los puntos **2, 3, 4 y 5** de `proyecto api node express.md`,
además de la documentación pendiente del punto **0.1**. El punto 6 (seguridad: helmet,
rate-limit, bcrypt, JWT) queda **fuera de alcance** por petición explícita del usuario.

## Problema
El proyecto tiene el punto 1 (MVC) bien resuelto, pero los puntos 2–5 solo cubren lo mínimo
heredado del CRUD base: sin dotenv, sin logging (winston/morgan), sin manejo de errores de
conexión, modelos con un solo tipo de dato, sin paginación ni filtros, el DELETE no responde
204, sin validación con express-validator, sin CORS y sin transacciones.

## Por qué
El usuario pidió "adelante con todo, y déjalo bien como se pide".

## Alcance (autorizado)
Dentro: puntos 2, 3, 4, 5 + documentación 0.1.
Fuera: punto 6 (seguridad), puntos 7–10 (testing, swagger, docker, monitoring).

## Restricciones
- Mantener arquitectura MVC ya existente y el estilo del proyecto (comentarios y mensajes en español).
- Express 5 + Mongoose 9, ESM (`"type": "module"`).
- No añadir librerías de seguridad propias del punto 6 (helmet, express-rate-limit, bcrypt, JWT).
- Los `id` de PUT siguen viajando en el body para no romper la colección de Postman existente
  (decisión ya documentada en el README).
- Transacciones requieren replica set: documentar que en Atlas funciona y en un `mongod`
  standalone local no.

## Tareas

- [x] **T1 — Punto 2: dotenv + logger + conexión robusta**
  - Añadir dependencias: `dotenv`, `winston`, `morgan`, `express-validator`, `cors`, `@faker-js/faker`.
  - `src/config/env.js`: cargar `.env` con dotenv; `port`, `nodeEnv`, `logLevel`, `corsOrigins`.
  - `src/config/logger.js`: winston con `logs/error.log` (solo errores), `logs/combined.log` (todo)
    y `logs/access.log` (solo accesos API); consola en desarrollo; formato JSON.
  - `src/config/db.js`: try/catch + listeners `connected/error/disconnected/reconnected` con logs.
  - `src/index.js`: arranque con manejo de fallo de conexión y cierre ordenado (SIGINT/SIGTERM).
  - `.gitignore`: ignorar `logs/` y `*.log`.
  - `.env.example`: añadir `PORT`, `NODE_ENV`, `LOG_LEVEL`, `CORS_ORIGINS`.

- [x] **T2 — Punto 3: modelos con tipos, validaciones y normalización**
  - `Libro`: tipos variados (String, Number, Boolean, Date, enum), validaciones (`required`,
    `enum`, `minlength`, `maxlength`, `min`, `max`, `match`), `trim`, índice `unique` (isbn).
  - `Socio`: email con `lowercase`+`trim`+`match`, `unique`, teléfono con `match`, `enum` de tipo,
    `Boolean`, `Date`, hook `pre('save')` (código de socio).
  - `Prestamo`: nueva colección que relaciona `Libro` y `Socio` (necesaria para la transacción).

- [x] **T3 — Punto 4: servicios y controladores**
  - `asyncHandler` para errores centralizados (try/catch + next).
  - `getAll` con paginación estilo pokeapi (`count`, `page`, `limit`, `totalPages`, `results`) y
    filtros dinámicos por campo del esquema.
  - `delete` responde **204** sin cuerpo (como pide la guía).
  - Seed con `@faker-js/faker`: ~200 libros, ~200 socios y préstamos; script `npm run seed`.
  - Endpoint con transacción: `DELETE /libros/:id/cascada` borra el libro y sus préstamos de forma atómica.

- [x] **T4 — Punto 5: middlewares**
  - Middleware de errores mejorado (CastError, ValidationError, clave duplicada, ApiError, 500 con logger).
  - Validación + sanitización con `express-validator` y mensajes descriptivos (libros y socios).
  - Logging de accesos: morgan (dev) / winston (prod) escribiendo SOLO a `access.log`.
  - CORS configurable por `.env`, aplicado global, con frontend de prueba en `frontend/demo.html`.

- [x] **T5 — Documentación**
  - `docs/refactor/antes/server.js` (versión de un solo archivo "antes") y `docs/refactor/refactor-0.1.md` (punto 0.1).
  - README actualizado (endpoints, variables, logs, CORS, scripts, decisiones).
  - Colección Postman actualizada (204 en DELETE, forma paginada, filtros, cascada, campos nuevos).

## Criterios de aceptación
- `npm install` y `npm run dev` arrancan sin errores con un `.env` válido.
- `npm run seed` rellena las colecciones.
- `GET /libros?page=1&limit=10&genero=novela` devuelve la estructura paginada y filtra.
- `DELETE /libros/:id` responde 204 vacío; repetirlo responde 404; con id inválido, 400.
- `DELETE /libros/:id/cascada` borra libro + préstamos (transacción).
- Un body inválido responde 400 con mensajes descriptivos de express-validator.
- Se generan `logs/error.log`, `logs/combined.log` y `logs/access.log` con el contenido correcto.
- Petición desde un origen no permitido por CORS es rechazada; desde uno permitido, aceptada.

## Verificación (ejecutada)
- `node --check` de todos los ficheros `.js` de `src/` y `docs/`: OK.
- Arranque real contra el MongoDB Atlas del `.env` (replica set, así que las transacciones funcionan;
  no hizo falta Docker) y 29 comprobaciones vía `fetch`: **29 ok / 0 fail**.
  - Paginación (count/results/next/previous/page/limit/totalPages), filtro `genero=novela`,
    create 201, read 200, update 200, body inválido 400 con `errors[]`, id inválido 400,
    inexistente 404, préstamos populados, cascada transaccional (borró 1 préstamo),
    DELETE 204, DELETE repetido 404, ruta desconocida 404, CORS 403 para origen no permitido.
- Logs generados: `logs/access.log` (solo nivel `http`), `logs/combined.log` (app),
  `logs/error.log` (vacío: no hubo errores).

## Estado
Cerrado. Todos los criterios de aceptación verificados. Punto 6 (seguridad) fuera de alcance por
petición del usuario.
Nota: el seed se ejecutó contra la BD de desarrollo del `.env` (efecto colateral directo), y el
`.env` del usuario no tiene `CORS_ORIGINS` todavía (documentado en `.env.example` y README).

## Trazabilidad de ruta
- T1–T5: **delegado directo** (writer único). Disparador: 2+ ficheros no triviales.
- Verificación y correcciones: inline en el orquestador.

## Entrega
`ask-on-risk`. Heurística de ~400 líneas superada con holgura; el proyecto **no es un repositorio
git** (sin commits ni PRs), así que la entrega es un único conjunto de ficheros en la carpeta.
