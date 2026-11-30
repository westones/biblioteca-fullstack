import { body, param, query } from 'express-validator';

const tiposValidos = ['estudiante', 'profesor', 'general'];

// Cada regla es una función: así se puede reutilizar sin que una modifique a la otra
const reglasNombre = (opcional = false) => {
  const regla = body('nombre');
  if (opcional) regla.optional({ values: 'falsy' });
  return regla
    .trim()
    .notEmpty().withMessage('El nombre es obligatorio')
    .isLength({ min: 2 }).withMessage('El nombre debe tener al menos 2 caracteres')
    .escape();
};

const reglasApellidos = () => body('apellidos')
  .optional({ values: 'falsy' })
  .trim()
  .escape();

const reglasEmail = (opcional = false) => {
  const regla = body('email');
  if (opcional) regla.optional({ values: 'falsy' });
  return regla
    .isString().withMessage('El email debe ser texto')
    .trim()
    .notEmpty().withMessage('El email es obligatorio')
    .isEmail().withMessage('El email no tiene un formato válido')
    .matches(/^[^<>"']+$/).withMessage('El email contiene caracteres no permitidos')
    .normalizeEmail();
};

const reglasTelefono = () => body('telefono')
  .optional({ values: 'falsy' })
  .trim()
  .matches(/^\+?\d{9,15}$/).withMessage('El teléfono debe tener entre 9 y 15 dígitos');

const reglasFechaNacimiento = () => body('fechaNacimiento')
  .optional({ values: 'falsy' })
  .isISO8601().withMessage('La fecha de nacimiento no es una fecha válida')
  .toDate();

const reglasTipo = () => body('tipo')
  .optional({ values: 'falsy' })
  .isIn(tiposValidos).withMessage(`El tipo debe ser uno de: ${tiposValidos.join(', ')}`);

const reglasActivo = () => body('activo')
  .optional({ values: 'falsy' })
  .isBoolean().withMessage('activo debe ser true o false')
  .toBoolean();

export const listarSociosRules = [
  query('page').optional({ values: 'falsy' }).isInt({ min: 1, max: 100000 })
    .withMessage('page debe estar entre 1 y 100000'),
  query('limit').optional({ values: 'falsy' }).isInt({ min: 1, max: 100 }).withMessage('limit debe estar entre 1 y 100'),
  query('sort').optional({ values: 'falsy' }).isIn(['asc', 'desc']).withMessage('sort debe ser asc o desc'),
  query('q').optional({ values: 'falsy' }).trim().isLength({ max: 100 })
    .withMessage('La búsqueda no puede superar 100 caracteres').escape(),
  // Los filtros de tipo enum no se validan: un valor que no existe devuelve 0 resultados
  query('tipo').optional({ values: 'falsy' }).trim(),
  query('activo').optional({ values: 'falsy' })
    .isIn(['true', 'false']).withMessage('activo debe ser true o false'),
];

export const idSocioRules = [
  param('id').isMongoId().withMessage('El id no es válido'),
];

export const crearSocioRules = [
  reglasNombre(),
  reglasApellidos(),
  reglasEmail(),
  reglasTelefono(),
  reglasFechaNacimiento(),
  reglasTipo(),
  reglasActivo(),
];

export const actualizarSocioRules = [
  body('id').trim().notEmpty().withMessage('Falta el id del socio').isMongoId().withMessage('El id no es válido'),
  reglasNombre(true),
  reglasApellidos(),
  reglasEmail(true),
  reglasTelefono(),
  reglasFechaNacimiento(),
  reglasTipo(),
  reglasActivo(),
];
