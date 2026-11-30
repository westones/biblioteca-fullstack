import { ApiError } from '../utils/ApiError.js';

// Busca claves que empiecen por $ en cualquier nivel del body
const tieneOperador = (valor) => {
  if (!valor || typeof valor !== 'object') return false;
  return Object.entries(valor).some(([clave, hijo]) => clave.startsWith('$') || tieneOperador(hijo));
};

// Evita que un PUT envíe operadores de Mongo ($set, $unset, etc.)
export const rejectOperators = (req, res, next) => {
  if (tieneOperador(req.body)) {
    return next(new ApiError(400, 'No se permiten operadores de Mongo en el body'));
  }
  next();
};
