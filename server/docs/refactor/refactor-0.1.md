# Refactor 0.1 — De un `server.js` monolítico a una arquitectura MVC por capas

Este documento explica el refactor que transforma la versión "antes" (un único
`server.js` con todo el CRUD de libros mezclado) en la versión actual, organizada
por capas y ubicada en `src/`.

- **Antes:** `docs/refactor/antes/server.js` — un solo archivo, unos cien olores de código.
- **Después:** el árbol `src/` — modelos, controladores, servicios, rutas y middlewares separados.

---

## ¿Qué es refactorizar y por qué?

Refactorizar es **cambiar la estructura interna del código sin cambiar su comportamiento
externo**. La API sigue respondiendo a las mismas peticiones; lo que cambia es *cómo* está
escrito por dentro.

Se refactoriza porque el código que funciona hoy puede volverse imposible de mantener mañana:

- Cada cambio pequeño obliga a leer y tocar un archivo gigante.
- Los errores se repiten en cada endpoint porque no hay un sitio único que los maneje.
- Las respuestas salen con formatos distintos y es imposible predecir qué devuelve cada ruta.
- Añadir funcionalidad (paginación, filtros, préstamos, cascada) multiplica la duplicación.

El refactor **no añade funcionalidad**: prepara el terreno para poder añadirla sin romper nada.

---

## Code smells detectados

Un *code smell* (olor de código) es una señal de que algo está mal estructurado. Estos son
los que aparecen en `docs/refactor/antes/server.js`:

### 1. Todo en un solo archivo ("God file")

El archivo define el servidor, la conexión a Mongo, el modelo, las rutas y los cinco
manejadores. Cualquier responsabilidad vive ahí.

**Antes**
```js
const app = express();
mongoose.connect('mongodb://127.0.0.1:27017/biblioteca');
const Libro = mongoose.model('Libro', new mongoose.Schema({ ... }));
app.get('/libros', function (req, res) { /* ... */ });
```
**Después** una responsabilidad por archivo:
- `src/models/Libro.js` → el esquema.
- `src/services/libroService.js` → el acceso a la base de datos.
- `src/controllers/libroController.js` → la lógica de la petición y la respuesta.
- `src/routes/libroRoutes.js` → el mapeo URL → controlador.
- `src/app.js` → el ensamblado de Express.
- `src/index.js` → el arranque y la conexión con la base de datos.

### 2. Sin capa de acceso a datos (la lógica de Mongo está en la ruta)

Las consultas a Mongo se escriben dentro de cada `app.get`/`app.post`. Cambiar una consulta
obliga a buscarla entre las rutas.

**Después:** los servicios concentran las consultas (`Libro.find`, `countDocuments`,
`findByIdAndUpdate`, `deleteMany`…) y el controlador solo orquesta.

### 3. Lógica duplicada

El patrón "buscar, comprobar `err`, comprobar `null`, responder" se repite en cada endpoint.
Toda la construcción de la respuesta de error se copia y pega.

**Después:** un único middleware `src/middlewares/errorHandler.js` decide el código y el
cuerpo de todos los errores; los controladores solo lanzan `ApiError`.

### 4. Sin validación de entrada

`req.body` se pasa tal cual a Mongoose. Nada comprueba que exista `titulo` ni que el id sea
un ObjectId.

**Después:** `src/validators/` define reglas con `express-validator` y
`src/middlewares/validate.js` las ejecuta y agrupa los mensajes.

### 5. Respuestas inconsistentes

Unas veces `res.send(datos)`, otras `res.send({ ok: true, datos })`, otras
`res.send({ mensaje: 'borrado', dato })`, otras texto plano (`res.send('error')`).

**Después:** un contrato homogéneo: los recursos se devuelven como objeto directo o como
`{ msg, entidad }`, los errores como `{ msg }` o `{ msg, errors }`, y los códigos HTTP son
correctos (200, 201, 204, 400, 404, 409, 500).

### 6. `console.log` por todas partes

El registro se hace con `console.log`/`console.log(err)` sin niveles ni destino duradero.

**Después:** `winston` escribe en `logs/` un fichero por día (`error-fecha.log`,
`combined-fecha.log` y `access-fecha.log`) y el middleware `requestLogger` registra los
accesos con información estructurada. Nada de `console.log` en producción.

### 7. Strings mágicos

La URI de Mongo, el puerto, la ruta `/libros` y los mensajes están escritos directamente en
el código.

**Después:** la configuración vive en `.env` (leída en `src/config/env.js`) y las cadenas se
reutilizan vía constantes y validadores.

### 8. Sin control de los `async` (callbacks anidados)

El código usa callbacks de Mongoose (`function (err, datos)`) con el `if (err)` repetido,
sin `try/catch` ni propagación de errores.

**Después:** controladores `async` envueltos con `asyncHandler`, que convierte cualquier
rechazo en una llamada a `next(err)`; el `errorHandler` hace el resto.

### 9. Nombres poco descriptivos

Variables como `datos`, `nuevo`, `borrado`, `dato`, `puerto` o `mal` no explican su intención.

**Después:** nombres que dicen qué son: `libro`, `prestamosBorrados`, `totalPages`, `skip`,
`corsOrigins`, etc.

### 10. Sin 404 ni método nuevo para rutas desconocidas

Una ruta inexistente cae en el comportamiento por defecto de Express (HTML o texto) y no hay
respuesta uniforme.

**Después:** `src/middlewares/notFound.js` responde `404 { msg }` para cualquier ruta no
declarada.

---

## Antipatrones identificados

Un **antipatrón** es una solución "habitual" que parece razonable pero empeora el diseño.
Los que se ven en la versión "antes":

| Antipatrón | Cómo aparece en el `server.js` | Consecuencia |
| --- | --- | --- |
| **God Object / God file** | Un archivo con servidor, modelo, rutas y lógica | Difícil de leer, probar y cambiar |
| **Copy-paste programming** | El mismo bloque `if (err) { ... }` repetido | Un arreglo hay que hacerlo N veces |
| **Magic strings / magic numbers** | `3000`, `'mongodb://...'`, `'mal'` | Cambios propensos a error |
| **Callback hell** | Callbacks anidados sin promesas | Flujo de error incontrolable |
| **Shotgun surgery** | Un cambio afecta a muchos sitios a la vez | Mantenimiento caro |
| **Inconsistent interface** | `res.send` vs `res.json`, formatos distintos | Cliente frágil |
| **No validation** | Confiar en `req.body` | Datos corruptos en la base |
| **Primitive obsession** | Todo son `String`/`Number` sueltos | Sin tipos ni reglas |

---

## Mejoras aplicadas

### Separación MVC por capas

```
Petición → routes → controller → service → model → MongoDB
                                   ↑
                        (la respuesta hace el camino de vuelta)
```

- **Model (M):** `src/models/` — esquemas de Mongoose con validación propia.
- **Controller (C):** `src/controllers/` — interpreta la petición y decide la respuesta.
- **Service:** `src/services/` — único punto que habla con la base de datos.
- **Routes:** `src/routes/` — declara qué URL llama a qué controlador.
- **V:** al ser una API, la "vista" es el JSON que el controlador envía.
- **Middlewares y utils:** validación, logging, errores, paginación y filtros reutilizables.

### Gestión de errores centralizada

Un solo middleware decide el código y el cuerpo de cualquier error:

- `CastError` → `400` (el id no es un ObjectId válido).
- `ValidationError` de Mongoose → `400` con `errors: [{ campo, mensaje }]`.
- Clave duplicada (`code 11000`) → `409`.
- `ApiError` con `status` → ese status (`404`, `400`…).
- Cualquier otro → `500` y registro en `error-<fecha>.log`.

### Respuestas JSON homogéneas y códigos HTTP correctos

| Situación | Código | Cuerpo |
| --- | --- | --- |
| Listado | 200 | `{ meta, links, data }` |
| Recurso encontrado | 200 | el objeto del recurso |
| Recurso creado | 201 | `{ msg, entidad }` |
| Recurso actualizado | 200 | `{ msg, entidad }` |
| Recurso borrado | 204 | *(sin cuerpo)* |
| Datos inválidos | 400 | `{ msg, errors }` |
| No encontrado | 404 | `{ msg }` |
| Duplicado | 409 | `{ msg }` |
| Error interno | 500 | `{ msg }` |

---

## Tabla "Antes → Después"

| # | Problema (antes) | Solución (después) |
| --- | --- | --- |
| 1 | Un solo `server.js` | Capas separadas en `src/` (models, services, controllers, routes, middlewares) |
| 2 | Consultas Mongo dentro de las rutas | `src/services/*.js` concentran el acceso a datos |
| 3 | Código duplicado en cada endpoint | Middleware de errores único + `asyncHandler` |
| 4 | Sin validación | `src/validators/` con `express-validator` |
| 5 | Respuestas inconsistentes | Contrato JSON homogéneo y códigos HTTP correctos |
| 6 | `console.log` disperso | `winston` (`logs/` por fecha) + `requestLogger` (`access-fecha.log`) |
| 7 | Strings/números mágicos | Configuración en `.env` leída por `src/config/env.js` |
| 8 | Callbacks anidados sin control | Controladores `async` + `asyncHandler` + `errorHandler` |
| 9 | Nombres pobres | Nombres descriptivos (`prestamosBorrados`, `totalPages`, `skip`…) |
| 10 | Sin 404 uniforme | `src/middlewares/notFound.js` responde `404 { msg }` |
| 11 | Sin paginación | `src/utils/pagination.js` + respuesta con `meta` y `links` |
| 12 | Sin filtros | `src/utils/buildFilters.js` (`?q=` y campos exactos) + `sanitizeFilter` de Mongoose |

---

## Capturas "antes" y "después"

Las capturas del antes/después están generadas en `docs/refactor/capturas/`:

| Imagen | Qué muestra |
| --- | --- |
| `refactor-01-antes-server-js.png` | **Antes**: `docs/refactor/antes/server.js` completo (un solo archivo, con los code smells). |
| `refactor-02-despues-estructura.png` | **Después**: árbol de carpetas del proyecto, separado por capas. |
| `refactor-03-despues-app-js.png` | **Después**: `src/app.js` (ensamblado de Express). |
| `refactor-04-despues-errorHandler.png` | **Después**: `src/middlewares/errorHandler.js` (errores centralizados). |
| `refactor-05-despues-libroController.png` | **Después**: `src/controllers/libroController.js` (controlador delgado). |
| `refactor-06-despues-modelo-Libro.png` | **Después**: `src/models/Libro.js` (tipos y validaciones). |
| `refactor-07-despues-logger.png` | **Después**: `src/config/logger.js` (logging con winston). |

> Para añadir más, captura `docs/refactor/antes/server.js` o cualquier fichero de `src/` con la misma
> resolución y zoom, para que el contraste "antes vs. después" quede limpio.
