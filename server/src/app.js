import express from 'express';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import swaggerUi from 'swagger-ui-express';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import routes from './routes/index.js';
import { swaggerDocument } from './config/swagger.js';
import { isProd } from './config/env.js';
import { notFound } from './middlewares/notFound.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { requestLogger } from './middlewares/requestLogger.js';
import { corsMiddleware } from './config/cors.js';
import { apiLimiter } from './middlewares/rateLimiter.js';
import { apiSlowDown } from './middlewares/slowDownLimiter.js';
import { rejectOperators } from './middlewares/rejectOperators.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();

// 1. Cabeceras de seguridad en todas las respuestas, también en CORS y preflight.
// La API solo devuelve JSON, así que se desactivan las políticas pensadas para HTML.
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false,
  crossOriginResourcePolicy: false,
  crossOriginOpenerPolicy: false,
}));

// 2. CORS: responde a OPTIONS antes de llegar a las rutas
app.use(corsMiddleware);

// 3. Logging de accesos
app.use(requestLogger);

// 4. Frenado progresivo y límite de peticiones por IP
app.use(apiSlowDown);
app.use(apiLimiter);

// 5. Parseo de bodies con límite de tamaño
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));
app.use(cookieParser());
app.use(rejectOperators);

// 6. Documentación de la API: /docs
// El favicon y el CSS viven en /static (raíz del proyecto)
app.use(express.static(resolve(__dirname, '../static')));
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument, {
  customCssUrl: '/css/swagger-custom.css',
  customSiteTitle: 'Docs API Biblioteca',
  customfavIcon: '/favicon.png',
  swaggerOptions: {
    // En producción el try-out solo permite GET, para no ensuciar la base de datos
    supportedSubmitMethods: isProd ? ['get'] : ['get', 'post', 'put', 'delete'],
  },
}));

// 7. Rutas de la API
app.use(routes);

// Siempre al final: 404 y manejador de errores
app.use(notFound);
app.use(errorHandler);

export default app;
