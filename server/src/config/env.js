import 'dotenv/config';

// Comprobación básica: sin URI no arrancamos
if (!process.env.MONGODB_URI) {
  throw new Error('Falta la variable de entorno MONGODB_URI (revisa tu .env)');
}

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  throw new Error('Falta JWT_SECRET o es demasiado corto (mínimo 32 caracteres)');
}

// Orígenes permitidos por CORS, separados por comas
const corsOrigins = (process.env.CORS_ORIGINS || '')
  .split(',')
  .map((origen) => origen.trim())
  .filter(Boolean);

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 3000,
  mongodbUri: process.env.MONGODB_URI,
  logLevel: process.env.LOG_LEVEL || 'info',
  corsOrigins,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1h',
  rateLimitMax: Number(process.env.RATE_LIMIT_MAX) || 100,
};

export const isProd = env.nodeEnv === 'production';
