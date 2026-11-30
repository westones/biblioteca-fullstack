import { body } from 'express-validator';

export const registerRules = [
  body('username')
    .isString().withMessage('El username debe ser texto')
    .trim()
    .notEmpty().withMessage('El username es obligatorio')
    .isLength({ min: 3, max: 30 }).withMessage('El username debe tener entre 3 y 30 caracteres')
    .matches(/^[a-z0-9_]+$/).withMessage('El username solo admite minúsculas, números y guion bajo')
    .toLowerCase(),
  body('email')
    .isString().withMessage('El email debe ser texto')
    .trim()
    .notEmpty().withMessage('El email es obligatorio')
    .isEmail().withMessage('El email no tiene un formato válido')
    .matches(/^[^<>"']+$/).withMessage('El email contiene caracteres no permitidos')
    .normalizeEmail(),
  body('password')
    .isString().withMessage('La contraseña debe ser texto')
    .notEmpty().withMessage('La contraseña es obligatoria')
    .isLength({ min: 8, max: 100 }).withMessage('La contraseña debe tener entre 8 y 100 caracteres')
    .matches(/[A-Z]/).withMessage('La contraseña debe tener al menos una mayúscula')
    .matches(/[a-z]/).withMessage('La contraseña debe tener al menos una minúscula')
    .matches(/\d/).withMessage('La contraseña debe tener al menos un número'),
];

export const loginRules = [
  body('email')
    .isString().withMessage('El email debe ser texto')
    .trim()
    .notEmpty().withMessage('El email es obligatorio')
    .isEmail().withMessage('El email no tiene un formato válido')
    .matches(/^[^<>"']+$/).withMessage('El email contiene caracteres no permitidos')
    .normalizeEmail(),
  body('password')
    .isString().withMessage('La contraseña debe ser texto')
    .notEmpty().withMessage('La contraseña es obligatoria')
    .isLength({ max: 100 }).withMessage('La contraseña no puede superar 100 caracteres'),
];
