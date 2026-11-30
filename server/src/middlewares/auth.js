import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { User } from '../models/User.js';
import { TokenBlacklist } from '../models/TokenBlacklist.js';
import { ApiError } from '../utils/ApiError.js';

// Acepta el token en la cabecera Authorization o en la cookie httpOnly
const extraerToken = (req) => {
  const header = req.headers.authorization;
  if (header?.startsWith('Bearer ')) return header.slice(7);
  return req.cookies?.token;
};

export const authenticate = async (req, res, next) => {
  try {
    const token = extraerToken(req);
    if (!token) throw new ApiError(401, 'Token no proporcionado');

    const payload = jwt.verify(token, env.jwtSecret);

    if (await TokenBlacklist.isBlacklisted(token)) {
      throw new ApiError(401, 'Token revocado');
    }

    const user = await User.findById(payload.id);

    if (!user) throw new ApiError(401, 'Token no válido');
    if (!user.activo) throw new ApiError(403, 'Usuario desactivado');

    req.user = user;
    next();
  } catch (err) {
    if (err instanceof ApiError) return next(err);
    next(new ApiError(401, 'Token no válido'));
  }
};

// Para rutas que solo puede usar un rol concreto (preparado para futuras rutas)
export const authorize = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return next(new ApiError(403, 'No tienes permisos para esta acción'));
  }
  next();
};
