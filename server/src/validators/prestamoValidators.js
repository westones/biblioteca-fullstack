import { body, query } from 'express-validator';

export const listarPrestamosRules = [
  query('page').optional({ values: 'falsy' }).isInt({ min: 1, max: 100000 })
    .withMessage('page debe estar entre 1 y 100000'),
  query('limit').optional({ values: 'falsy' }).isInt({ min: 1, max: 100 }).withMessage('limit debe estar entre 1 y 100'),
  query('sort').optional({ values: 'falsy' }).isIn(['asc', 'desc']).withMessage('sort debe ser asc o desc'),
  query('libro').optional({ values: 'falsy' }).isMongoId().withMessage('El id del libro no es válido'),
  query('socio').optional({ values: 'falsy' }).isMongoId().withMessage('El id del socio no es válido'),
  query('devuelto').optional({ values: 'falsy' })
    .isIn(['true', 'false']).withMessage('devuelto debe ser true o false'),
];

export const crearPrestamoRules = [
  body('libro').trim().notEmpty().withMessage('El libro es obligatorio')
    .isMongoId().withMessage('El id del libro no es válido'),
  body('socio').trim().notEmpty().withMessage('El socio es obligatorio')
    .isMongoId().withMessage('El id del socio no es válido'),
];
