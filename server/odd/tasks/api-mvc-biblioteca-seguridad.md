# ODD — api-mvc-biblioteca: punto 6 (Seguridad)

## Objetivo
Implementar la seguridad básica del punto 6 de la guía y preparar la parte de XSS
(asignada a Juan Manuel), adaptada a la API de biblioteca.

Rama: ninguna (el proyecto no es un repositorio git). Test runner: no hay framework;
verificación con `node --check`, servidor real y peticiones `fetch`.

## Specs

- **S1 — XSS (Juan Manuel)**: documento breve con descripción, daños, protección y
  demostración. Incluye una página `frontend/xss-demo.html` que compara `innerHTML`
  (vulnerable) con `textContent` (seguro).
- **S2 — Sanitización**: `express-validator` con `trim`, `escape` y `normalizeEmail`
  en los campos de texto; `mongoose.set('sanitizeFilter', true)` para operadores Mongo;
  `buildFilters` solo acepta campos permitidos.
- **S3 — Helmet**: cabeceras de seguridad (`X-Frame-Options`, `X-Content-Type-Options`,
  CSP, etc.) en todas las respuestas.
- **S4 — Límite de payload**: `express.json({ limit: '10kb' })` y
  `express.urlencoded({ limit: '10kb' })`.
- **S5 — Rate limiting**: límite global y límite más estricto en login, con respuesta
  `429`.
- **S6 — Autenticación**: modelo `User` con password cifrado con bcrypt, `select: false`,
  `toJSON` sin password, y endpoints `POST /api/auth/register`, `POST /api/auth/login`,
  `POST /api/auth/logout`, `GET /api/auth/profile` con JWT.
- **S7 — Endpoints privados**: `POST`, `PUT` y `DELETE` de libros, socios y préstamos
  requieren JWT; los `GET` siguen siendo públicos.
- **S8 — Cookies y entorno**: JWT en cookie `httpOnly`, `secure` en producción y
  `sameSite: 'strict'`; `JWT_SECRET` y `JWT_EXPIRES_IN` en `.env`/`.env.example`.
- **S9 — Documentación**: README, colección Postman y PDF de XSS actualizados.
- **S10 — Verificación**: registro, login, perfil, logout, 401 sin token, 403/429,
  cabeceras de helmet, límite de payload y XSS escapado.

## Tasks

- [x] T1 — Dependencias y entorno: helmet, express-rate-limit, jsonwebtoken, bcryptjs,
  cookie-parser; variables JWT.
- [x] T2 — Modelo `User`, servicio y validadores de autenticación.
- [x] T3 — Controlador, middleware `authenticate` y rutas `/api/auth`.
- [x] T4 — Helmet, payload limit, rate limiting y protección de rutas de escritura.
- [x] T5 — Documento XSS y página de demostración.
- [x] T6 — README, Postman y `.env.example`.
- [x] T7 — Verificación y cierre.

## Log

- **L1** — Petición del usuario:
  > genial, ahora hay que hacer el punto 6 de seguridad, y mi apartado es el 3. Juan Manuel sobre XSS, y despues implementar la seguridad basica como pide al final del punto 6.
- **L2** — La guía pide: sanitización, helmet, límite de payload, rate limiting, JWT o
  sesiones y endpoints de autenticación (register/login/logout/profile). El apartado 3
  (XSS) indica `express-validator` con `.escape()` y `normalizeEmail`.
- **L3** — Decisión: JWT en cookie `httpOnly` y también aceptado como `Bearer` para
  Postman. `logout` borra la cookie; con `Bearer` el cliente debe descartar el token
  (JWT sin estado).
- **L4** — Decisión: `bcryptjs` en lugar de `bcrypt` para evitar compilación nativa.
- **L5** — Decisión: proteger las escrituras (`POST`/`PUT`/`DELETE`) y dejar los `GET`
  públicos; no se añade un rol administrador obligatorio para no bloquear la demo.

- **L6** — Verificación (servidor real, puerto 3300): **17/17** comprobaciones.
  - Público: `GET /libros` 200; helmet con `X-Content-Type-Options: nosniff` y CSP.
  - Registro 201 sin password; duplicado 409; login 200 con token; login incorrecto 401.
  - Perfil con cookie `httpOnly` 200; perfil sin token y con token inválido 401.
  - Escrituras sin token 401 (`POST /socios`, `POST /prestamos`).
  - Escrituras con token: socio 201, libro 201, préstamo 201, cascada 200 y borrado de socio 204.
  - XSS: `<script>alert('XSS')</script>` se guarda como `&lt;script&gt;...`.
  - Payload de más de 10 KB → 413.
  - Rate limit de login → 429 (probado en la ejecución anterior).
- **L7** — Documento XSS: `docs/seguridad/3. XSS - Juan Manuel.pdf` (2 páginas) y demo
  `frontend/xss-demo.html`.
- **L8** — Incidencia durante la limpieza de datos de prueba: un `Prestamo.deleteMany({})`
  borró los 300 préstamos de la base de desarrollo. Se regeneraron con Faker usando los
  200 libros y 200 socios existentes; libros y socios no se tocaron. Conteos finales:
  200 libros, 200 socios y 300 préstamos.
- **L9** — Estado previo a la verificación independiente. Sin commits (el proyecto no es un repositorio git).

- **L10 — Cierre tras la reanudación**:
  - **B1** corregido con `src/middlewares/rejectOperators.js` (rechaza `$set`, `$unset`,
    etc. en el body con 400).
  - **B2** corregido: `helmet()` va antes de `corsMiddleware` en `src/app.js`.
  - **B3** corregido: `.isString()` en los validadores de login/registro; password no
    string devuelve 400.
  - **A1** corregido: email con `<`, `>`, `"` o `'` se rechaza en auth, socios y modelos.
  - **A2** corregido: `maxAge` de la cookie se calcula desde `JWT_EXPIRES_IN`.
  - **A5** corregido: README dice “campos de texto validados” y documenta el rechazo de
    operadores.
  - `npm test` (`node --test`): **6/6** pruebas de regresión en verde (helmet en CORS,
    payload 413, XSS por POST y `$set`, email con HTML, password no string, rutas
    protegidas y `Max-Age` de la cookie).
  - Smoke final en servidor real: **12/12** (registro/login/cookie `Max-Age`, socio, libro,
    `PUT` normal, `PUT` con `$set` 400, préstamo, cascada, `DELETE` socio, 401 sin token,
    CORS 403 y preflight 204 con cabeceras de helmet).
  - README, Postman (Auth + `$set` 400), PDF de XSS y PDF de preguntas actualizados.
  - Conteos finales de la base: **200 libros, 200 socios, 300 préstamos**. Sin servidores
    Node en marcha. Sin commits (el proyecto no es un repositorio git).
- **L11** — Estado: cerrado.
- **L12 — Apartado 6.1 (Seguridad básica) cerrado**:
  - Revisado `Descargas/6.1. Seguridad básica.odt`: añadidos el rate limit con
    MongoStore (`@sammaye/rate-limit-mongo`) y el slow-down (`express-slow-down`).
    `rateLimit.js` pasa a `rateLimiter.js`; `RATE_LIMIT_MAX` permite cambiar el límite.
  - Helmet configurado para una API JSON: se desactivan CSP, COEP, CORP y COOP.
  - `src/scripts/slowdown.js` y `npm run slowdown` para la prueba de 55 peticiones.
  - `npm test`: 6/6 en verde. Prueba real: 5 peticiones y la sexta 429; slow-down
    progresivo 1,2 s → 5,2 s; documento en Atlas (`rateLimitsApi`).
  - Entregable: `docs/entrega/6.1. Seguridad básica - API Biblioteca.odt` y `.pdf`
    (8 páginas, 20 figuras) con capturas en `docs/seguridad/6.1/capturas/`.
