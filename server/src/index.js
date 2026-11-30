import app from './app.js';
import { env } from './config/env.js';
import { connectDB, disconnectDB } from './config/db.js';
import { logger } from './config/logger.js';
import { cerrarStores } from './middlewares/rateLimiter.js';

const start = async () => {
  try {
    await connectDB();

    const server = app.listen(env.port, () => {
      logger.info(`Servidor escuchando en http://localhost:${env.port}`, { env: env.nodeEnv });
    });

    // Cierre ordenado: paramos el servidor y cerramos la conexión
    const shutdown = (signal) => {
      logger.warn(`Recibida señal ${signal}. Cerrando...`);
      server.close(async () => {
        await cerrarStores();
        await disconnectDB();
        process.exit(0);
      });
    };

    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));
  } catch (err) {
    logger.error('El servidor no ha podido arrancar', { error: err.message });
    process.exit(1);
  }
};

start();
