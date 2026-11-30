import rateLimit from 'express-rate-limit';
import MongoStore from '@sammaye/rate-limit-mongo';
import { env } from '../config/env.js';
import { logger } from '../config/logger.js';

export const ventanaMs = 15 * 60 * 1000;

// En tests el rate limit no se aplica: estorba y no se prueba.
const enTests = env.nodeEnv === 'test';
const passthrough = (req, res, next) => next();

const stores = [];

// Guarda los contadores en MongoDB (Atlas), no en memoria del proceso
const crearStore = (coleccion) => {
  const store = new MongoStore({
    uri: env.mongodbUri,
    collectionName: coleccion,
    expireTimeMs: ventanaMs,
    errorHandler: (error) => logger.error('Error en el store del rate limit', { error: error.message }),
  });
  stores.push(store);
  return store;
};

const opcionesComunes = {
  windowMs: ventanaMs,
  standardHeaders: true,
  legacyHeaders: false,
};

// Límite general para toda la API
export const apiLimiter = enTests ? passthrough : rateLimit({
  ...opcionesComunes,
  limit: env.rateLimitMax,
  store: crearStore('rateLimitsApi'),
  handler: (req, res) =>
    res.status(429).json({ msg: 'Demasiadas peticiones, intenta más tarde' }),
});

// Límite más estricto para el login (fuerza bruta)
export const loginLimiter = enTests ? passthrough : rateLimit({
  ...opcionesComunes,
  limit: 10,
  store: crearStore('rateLimitsLogin'),
  handler: (req, res) =>
    res.status(429).json({ msg: 'Demasiados intentos de login, intenta más tarde' }),
});

// Cierra las conexiones del store al apagar el servidor o al terminar los tests
export const cerrarStores = async () => {
  await Promise.all(
    stores.map(async (store) => {
      const cliente = store.getClient();
      if (cliente) await cliente.close();
    })
  );
};
