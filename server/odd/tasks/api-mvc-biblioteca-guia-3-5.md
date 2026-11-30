# ODD — api-mvc-biblioteca: cumplir las guías 3-4 (Modelos y controladores) y 5 (Middleware)

> **Nota:** el punto 6 de seguridad se implementó después. Ver
> `odd/tasks/api-mvc-biblioteca-seguridad.md`.


## Objetivo
Replicar en `api-mvc-biblioteca` lo que indican `docs/guias/3-4- Modelos y Controladores.odt` y
`docs/guias/5. Middleware.odt`, adaptado al dominio de la biblioteca, y simplificar el código para
que sea comprensible por un alumno de 2.º de DAW.

Rama: ninguna (el proyecto no es un repositorio git). Entrega: conjunto de ficheros.
Test runner: no hay framework de tests; verificación con `node --check` y peticiones `fetch`.

## Specs

- **S1** — Modelos con validaciones y restricciones: `"Uso de longitudes máximas, mínimas, índices, y match."`,
  formato de email y `"Evita que passwords y el campo __v se muestren en listados"`.
  No hay colección de usuarios con password (punto 6 fuera de alcance); se aplica el ocultado de `__v`.
- **S2** — `"Utilización de la librería FAKER para generar cientos de usuarios que respeten las restricciones del modelo."`
  Ya existe `npm run seed`; debe seguir funcionando.
- **S3** — Paginador con la forma de la guía:
  `"meta": { "total", "page", "limit", "totalPages", "hasPrev", "hasNext" }`,
  `"links": { "self", "first", "prev", "next", "last" }` y `"data"`.
- **S4** — `"Query string ?q=search_word"` / `"Busca usuarios que contengan la cadena de búsqueda en su username"`.
  En la biblioteca: `q` busca por `titulo` (libros) y por `nombre` (socios).
- **S5** — `"Query string: ?campo=valor"` / `"Busca exactamente los que tengan ese campo con ese valor exacto."`
- **S6** — `"?sort=asc|desc"` / `"Ordena por username (ASC por defecto)"`.
  En la biblioteca: `titulo` (libros), `nombre` (socios) y `fechaPrestamo` (préstamos), ASC por defecto.
- **S7** — `"El borrado solamente devuelve el código de error"` → `204` sin cuerpo.
- **S8** — `"Errores con información estructurada. En ‘deelopment’ añade el stack de información para debug."`
  y `"En Producción no expone datos de la infraestuctura que pueden ser sensibles."`
- **S9** — Middleware `src/middlewares/validate.js` + `"Se añade carpeta validators para validadores."`
  Reglas con `trim`, `notEmpty().withMessage`, `isLength`, `.escape()`, `optional({ values: 'falsy' })`,
  `isInt().toInt()`, `isBoolean().toBoolean()`. Rutas encadenan validador específico + `validate` + controlador.
- **S10** — `"Activamos sanitizeFilter en Mongoose como capa adicional contra inyección NoSQL."` en `config/db.js`.
- **S11** — Logging en 3 ficheros por fecha: `access-fecha.log`, `error-fecha.log`, `combined-fecha.log`,
  con campos `method`, `url`, `status`, `duracionMs`, `ip`, `userAgent`, `contentLength`.
- **S12** — CORS primero en la lista de middleware; en desarrollo permite cualquier puerto de `localhost`;
  en producción solo `CORS_ORIGINS`; el `errorHandler` responde `403` con `"Origen no permitido"`.
- **S13** — Simplicidad para 2.º de DAW: sin introspección del esquema ni utilidades “ingeniosas”;
  filtros explícitos por recurso, controladores y servicios delgados.

## Tasks

- [x] T1 — Config: logger por fecha, requestLogger estructurado (sin morgan), CORS primero y permisivo en dev, `sanitizeFilter`.
- [x] T2 — Errores: `errorHandler` estructurado con `stack` solo en desarrollo y CORS 403; `validate` con `"Error de validación"`.
- [x] T3 — Validadores movidos a `src/validators/`, reglas de lista/id y `escape()`; rutas encadenadas.
- [x] T4 — Modelos: ocultar `__v` con `toJSON`.
- [x] T5 — Paginación `meta`/`links`/`data`; filtros `q` + exactos y `sort=asc|desc`; servicios y controladores simplificados.
- [x] T6 — Documentación: README, `.env.example`, colección Postman y `docs/refactor/refactor-0.1.md`.
- [x] T7 — Verificación: `node --check`, arranque real y peticiones de aceptación.

## Log

- **L1** — Petición original del usuario:
  > Tienes dos archivos en /docs que son 5. Middleware.odt, y 3-4 MOdelos y controladores.odt, necesito que revises si mi proyecto cumple con eso, y que el codigo que está implementando no sea tan complicado para el nivel de un alumno de segundo de daw, y esos 2 archivos tienes que replicarlos como se indica.
- **L2** — Hallazgos de la revisión: el proyecto cumple S1/S2/S7 parcialmente y S9/S10/S12 en parte;
  no cumple S3 (forma `count/results/next/previous`), S4 (`q`), S5 (texto por regex parcial, no exacto),
  S6 (`sort` multcampo, no `asc|desc`), S8 (sin `stack` en desarrollo), S11 (nombres sin fecha),
  S12 (CORS después del logger y sin modo permisivo local). S13: `buildFilters` con introspección del
  esquema y `buildPageUrl` duplicado en tres controladores.
- **L3** — Decisión: se mantiene el endpoint extra `DELETE /libros/:id/cascada` (transacción) porque ya
  existía y está documentado; el resto del código se simplifica. No se añade autenticación/password
  (punto 6 fuera de alcance).
- **L4** — Verificado en Express 5: los sanitizers de `express-validator` sobre `req.query` no persisten
  (el getter vuelve a parsear la URL). Por eso la query se valida en los validadores y se convierte en
  el servicio con `Number()` / `=== 'true'`; los `toInt()`/`toBoolean()` se mantienen en `body`.
- **L5** — `sanitizeFilter` envuelve objetos con claves `$`; para que `?q=` siga funcionando se usa
  `new RegExp(...)` (no un objeto `{ $regex }`), que `sanitizeFilter` no envuelve.

- **L6** — Verificación ejecutada (servidor real contra la BD de `.env`, puerto 3100):
  - `node --check` de todos los ficheros de `src/`: OK.
  - **26/26** comprobaciones de aceptación: forma `meta/links/data`, `__v` oculto, `?q=`,
    filtro exacto (`genero=inventado` → `total: 0`), `sort=desc/asc`, `page` inválida → 400 con
    `stack` en development, id inválido → 400, body vacío → 400 con `errors[]`, create 201,
    escape HTML en `titulo`, ISBN duplicado → 409, PUT 200, DELETE 204 vacío, DELETE repetido
    404, filtros de socios, préstamos paginados, CORS `localhost:5505` permitido,
    `127.0.0.1:5505` → 403 `"Origen no permitido"`, preflight OPTIONS 204, ruta desconocida 404.
  - **9/9** comprobaciones extra: filtro `anioPublicacion` exacto, `q` en socios, `sort=asc`,
    intento de inyección `?q[$ne]=` ignorado, cascada transaccional (libro + préstamo) y
    `GET /libros/:id` sin `__v`.
  - **5/5** comprobaciones de actualización parcial: PUT sin `nombre`/`email` funciona,
    `ValidationError` de Mongoose → 400 con `errors[]`, POST vacío sigue 400, PUT inexistente 404.
  - **Producción**: `NODE_ENV=production` devuelve 400 sin `stack` y CORS bloquea `localhost`
    fuera de la lista blanca.
  - Logs generados: `access-2026-10-22.log` (JSON con `method`, `url`, `status`, `duracionMs`,
    `ip`, `userAgent`, `contentLength`), `combined-2026-10-22.log` y `error-2026-10-22.log`.
  - Bug preexistente encontrado y corregido: el hook `pre('save')` de `Socio` usaba `next`, que
    Mongoose 9 ya no pasa; ahora es síncrono.
- **L7** — Verificación independiente (`gentle-ai-verify`): 40/40 probes de aceptación en
  development. Encontró dos bloqueos que se corrigieron:
  - **B1 (S5)**: `disponible=0`, `activo=no`, `devuelto=no`, `anioPublicacion=abc` devolvían
    200 con todos los registros porque el servicio solo mapeaba `'true'`/`'false'`. Ahora los
    validadores rechazan esos valores con 400 (`isIn(['true','false'])` y `isInt`), mientras
    que un enum inexistente sigue devolviendo `total: 0`.
  - **B2 (T6)**: `docs/refactor/refactor-0.1.md` seguía citando `src/middlewares/validators/`; corregido
    a `src/validators/`.
  - Advisory corregidos: `q` con espacios se recorta en `buildFilters`; se eliminó el
    `X-Total-Count` sin productor; `page` se limita a 100000.
  - Re-ejecutado: **40/40** en development. En production 38/38 aplicables (el preflight de
    `localhost` se bloquea a propósito porque no está en la lista blanca).
- **L8** — Estado: cerrado. Sin commits (el proyecto no es un repositorio git).
