import jwt from 'jsonwebtoken';
import { randomUUID } from 'node:crypto';
import { env, isProd } from '../config/env.js';
import * as authService from '../services/authService.js';
import { TokenBlacklist } from '../models/TokenBlacklist.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

// Convierte 1h, 30m, 7d, etc. a milisegundos para la cookie
const expiresInMs = (valor) => {
  const texto = String(valor);
  if (/^\d+$/.test(texto)) return Number(texto) * 1000;
  const match = /^(\d+)([smhd])$/.exec(texto);
  if (!match) return 60 * 60 * 1000;
  const cantidad = Number(match[1]);
  const unidad = { s: 1000, m: 60 * 1000, h: 60 * 60 * 1000, d: 24 * 60 * 60 * 1000 }[match[2]];
  return cantidad * unidad;
};

const cookieOptions = {
  httpOnly: true,
  secure: isProd,
  sameSite: 'strict',
  maxAge: expiresInMs(env.jwtExpiresIn),
};

// El jti hace único cada token: logout no cierra las demás sesiones.
const firmarToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
    jwtid: randomUUID(),
  });

export const register = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;
  const user = await authService.create({ username, email, password });
  res.status(201).json({ msg: 'Usuario creado', user });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await authService.findByEmail(email);

  if (!user || !(await user.compararPassword(password))) {
    throw new ApiError(401, 'Email o contraseña incorrectos');
  }
  if (!user.activo) throw new ApiError(403, 'Usuario desactivado');

  const token = firmarToken(user);
  res.cookie('token', token, cookieOptions);
  res.json({ msg: 'Sesión iniciada', token, user: user.toJSON() });
});

export const logout = asyncHandler(async (req, res) => {
  const token = req.headers.authorization?.startsWith('Bearer ')
    ? req.headers.authorization.slice(7)
    : req.cookies?.token;

  if (token) {
    await TokenBlacklist.add(token, expiresInMs(env.jwtExpiresIn));
  }

  res.clearCookie('token', { httpOnly: true, secure: isProd, sameSite: 'strict' });
  res.json({ msg: 'Sesión cerrada' });
});

export const profile = (req, res) => {
  res.json({ user: req.user });
};
