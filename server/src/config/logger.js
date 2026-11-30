import fs from 'node:fs';
import path from 'node:path';
import winston from 'winston';
import { env, isProd } from './env.js';

// Carpeta de logs (ignorada en git, mira .gitignore)
const logsDir = path.resolve('logs');
fs.mkdirSync(logsDir, { recursive: true });

// Un juego de ficheros por día: access-2026-10-22.log, error-2026-10-22.log, combined-2026-10-22.log
const fecha = new Date().toISOString().slice(0, 10);

const formato = winston.format.combine(
  winston.format.timestamp(),
  winston.format.errors({ stack: true }),
  winston.format.json()
);

// Logger principal: error-*.log solo errores; combined-*.log todo
export const logger = winston.createLogger({
  level: env.logLevel,
  format: formato,
  defaultMeta: { service: 'api-biblioteca' },
  transports: [
    new winston.transports.File({ filename: path.join(logsDir, `error-${fecha}.log`), level: 'error' }),
    new winston.transports.File({ filename: path.join(logsDir, `combined-${fecha}.log`) }),
  ],
});

// Logger de accesos: SOLO llamadas a la API -> access-*.log (nivel "http")
export const accessLogger = winston.createLogger({
  level: 'http',
  format: formato,
  transports: [
    new winston.transports.File({ filename: path.join(logsDir, `access-${fecha}.log`) }),
  ],
});

// En desarrollo también por consola
if (!isProd) {
  logger.add(
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.printf(({ level, message, timestamp }) => `${timestamp} ${level} ${message}`)
      ),
    })
  );
}
