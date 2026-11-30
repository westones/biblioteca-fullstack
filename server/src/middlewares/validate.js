import { validationResult } from 'express-validator';
import { ApiError } from '../utils/ApiError.js';

// Recoge los errores de express-validator y los manda al manejador central
export const validate = (req, res, next) => {
  const result = validationResult(req);
  if (result.isEmpty()) return next();

  const errors = result.array().map((error) => ({ campo: error.path, mensaje: error.msg }));
  next(new ApiError(400, 'Error de validación', errors));
};
