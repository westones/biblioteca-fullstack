import { logger } from '../config/logger.js';
import { isProd } from '../config/env.js';

// Decide el código HTTP a partir del tipo de error
const determinarStatus = (err) => {
  if (err.statusCode) return err.statusCode;
  if (err.status) return err.status; // ApiError
  if (err.name === 'ValidationError') return 400;
  if (err.name === 'CastError') return 400;
  if (err.code === 11000) return 409;
  if (err.type === 'entity.too.large') return 413;
  if (err.message?.startsWith('Origen no permitido por CORS')) return 403;
  return 500;
};

// Mensaje que ve el cliente (sin detalles internos en los 500)
const extraerMensaje = (err) => {
  if (err.name === 'ValidationError') return 'Error de validación';
  if (err.name === 'CastError') return 'El id no es válido';
  if (err.code === 11000) return 'Ya existe un registro con ese valor';
  if (err.type === 'entity.too.large') return 'El cuerpo de la petición es demasiado grande';
  if (err.message?.startsWith('Origen no permitido por CORS')) return 'Origen no permitido';
  const status = err.statusCode || err.status;
  if (status && status < 500) return err.message;
  return 'Error interno del servidor';
};

// Express reconoce un manejador de errores por tener 4 parámetros
export const errorHandler = (err, req, res, next) => {
  const status = determinarStatus(err);
  const cuerpo = { msg: extraerMensaje(err) };

  // Errores de validación del esquema de Mongoose
  if (err.name === 'ValidationError') {
    cuerpo.errors = Object.values(err.errors).map((error) => ({
      campo: error.path,
      mensaje: error.message,
    }));
  }

  // Errores de express-validator (ApiError): ya vienen como array
  if (Array.isArray(err.errors)) cuerpo.errors = err.errors;

  if (status >= 500) {
    logger.error(err.message, { stack: err.stack, method: req.method, url: req.originalUrl });
  }

  // Stack SOLO en desarrollo
  if (!isProd) cuerpo.stack = err.stack;

  res.status(status).json(cuerpo);
};
