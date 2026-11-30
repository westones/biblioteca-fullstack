import cors from 'cors';
import { env } from './env.js';
import { logger } from './logger.js';

// En desarrollo se permite cualquier puerto de localhost
const esLocalhost = /^http:\/\/localhost(:\d+)?$/;

export const corsOptions = {
  origin(origin, callback) {
    // Sin origen: Postman, curl o peticiones del propio servidor. Permitido.
    if (!origin) return callback(null, true);

    if (env.nodeEnv !== 'production' && esLocalhost.test(origin)) {
      return callback(null, true);
    }

    // En producción solo los orígenes de la lista blanca (.env)
    if (env.corsOrigins.includes(origin)) return callback(null, true);

    logger.warn('CORS bloqueado', { origin });
    return callback(new Error(`Origen no permitido por CORS: ${origin}`));
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
  maxAge: 86400,
};

export const corsMiddleware = cors(corsOptions);
