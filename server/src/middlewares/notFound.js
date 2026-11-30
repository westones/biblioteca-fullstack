import { ApiError } from '../utils/ApiError.js';

// Se ejecuta cuando ninguna ruta ha respondido a la petición
export const notFound = (req, res, next) => {
  next(new ApiError(404, `Ruta no encontrada: ${req.method} ${req.originalUrl}`));
};
