import mongoose from 'mongoose';
import { env } from './env.js';
import { logger } from './logger.js';

// Capa adicional contra inyección NoSQL: envuelve los operadores que llegan del cliente
mongoose.set('sanitizeFilter', true);

export const connectDB = async () => {
  // Eventos de conexión: registramos qué pasa con la base de datos
  mongoose.connection.on('connected', () => logger.info('MongoDB conectado'));
  mongoose.connection.on('error', (err) =>
    logger.error('Error de conexión con MongoDB', { error: err.message })
  );
  mongoose.connection.on('disconnected', () =>
    logger.warn('MongoDB desconectado. Mongoose intentará reconectar automáticamente')
  );
  mongoose.connection.on('reconnected', () => logger.info('MongoDB reconectado'));

  try {
    await mongoose.connect(env.mongodbUri, { serverSelectionTimeoutMS: 10000 });
    logger.info('Conexión inicial a MongoDB establecida');
  } catch (err) {
    logger.error('No se pudo conectar a MongoDB en el arranque', { error: err.message });
    throw err;
  }
};

export const disconnectDB = async () => {
  await mongoose.connection.close();
  logger.info('Conexión a MongoDB cerrada');
};
