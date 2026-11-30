import { ApiError } from '../utils/ApiError.js';

// Permite acceso si el usuario es admin O si accede a su propio recurso
export const authorizeOwnOrAdmin = (req, res, next) => {
  const userId = req.params.id;
  const isAdmin = req.user?.role === 'admin';
  const isOwnResource = req.user?._id?.toString() === userId;

  if (!isAdmin && !isOwnResource) {
    return next(new ApiError(403, 'No tienes permisos para esta acción'));
  }
  next();
};