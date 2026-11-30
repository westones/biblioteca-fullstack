import { body, param, query } from 'express-validator';

const generosValidos = ['novela', 'ensayo', 'poesía', 'teatro', 'infantil', 'ciencia ficción', 'fantasía', 'historia'];
const anioActual = new Date().getFullYear();

// Cada regla es una función: así se puede reutilizar sin que una modifique a la otra
const reglasTitulo = (opcional = false) => {
  const regla = body('titulo');
  if (opcional) regla.optional({ values: 'falsy' });
  return regla
    .trim()
    .notEmpty().withMessage('El título es obligatorio')
    .isLength({ min: 2, max: 200 }).withMessage('El título debe tener entre 2 y 200 caracteres')
    .escape();
};

const reglasAutor = (opcional = false) => {
  const regla = body('autor');
  if (opcional) regla.optional({ values: 'falsy' });
  return regla
    .trim()
    .notEmpty().withMessage('El autor es obligatorio')
    .isLength({ min: 2 }).withMessage('El autor debe tener al menos 2 caracteres')
    .escape();
};

const reglasIsbn = () => body('isbn')
  .optional({ values: 'falsy' })
  .trim()
  .matches(/^(?:\d{10}|\d{13})$/).withMessage('El ISBN debe tener 10 o 13 dígitos');

const reglasGenero = () => body('genero')
  .optional({ values: 'falsy' })
  .trim()
  .isIn(generosValidos).withMessage(`El género debe ser uno de: ${generosValidos.join(', ')}`);

const reglasAnio = () => body('anioPublicacion')
  .optional({ values: 'falsy' })
  .isInt({ min: 0, max: anioActual }).withMessage(`El año debe estar entre 0 y ${anioActual}`)
  .toInt();

const reglasPaginas = () => body('paginas')
  .optional({ values: 'falsy' })
  .isInt({ min: 1 }).withMessage('Las páginas deben ser un número mayor que 0')
  .toInt();

const reglasDisponible = () => body('disponible')
  .optional({ values: 'falsy' })
  .isBoolean().withMessage('disponible debe ser true o false')
  .toBoolean();

export const listarLibrosRules = [
  query('page').optional({ values: 'falsy' }).isInt({ min: 1, max: 100000 })
    .withMessage('page debe estar entre 1 y 100000'),
  query('limit').optional({ values: 'falsy' }).isInt({ min: 1, max: 100 }).withMessage('limit debe estar entre 1 y 100'),
  query('sort').optional({ values: 'falsy' }).isIn(['asc', 'desc']).withMessage('sort debe ser asc o desc'),
  query('q').optional({ values: 'falsy' }).trim().isLength({ max: 100 })
    .withMessage('La búsqueda no puede superar 100 caracteres').escape(),
  // Los filtros de tipo enum no se validan: un valor que no existe devuelve 0 resultados
  query('genero').optional({ values: 'falsy' }).trim(),
  query('disponible').optional({ values: 'falsy' })
    .isIn(['true', 'false']).withMessage('disponible debe ser true o false'),
  query('anioPublicacion').optional({ values: 'falsy' })
    .isInt({ min: 0, max: anioActual }).withMessage(`El año debe estar entre 0 y ${anioActual}`),
];

export const idLibroRules = [
  param('id').isMongoId().withMessage('El id no es válido'),
];

export const crearLibroRules = [
  reglasTitulo(),
  reglasAutor(),
  reglasIsbn(),
  reglasGenero(),
  reglasAnio(),
  reglasPaginas(),
  reglasDisponible(),
];

export const actualizarLibroRules = [
  body('id').trim().notEmpty().withMessage('Falta el id del libro').isMongoId().withMessage('El id no es válido'),
  reglasTitulo(true),
  reglasAutor(true),
  reglasIsbn(),
  reglasGenero(),
  reglasAnio(),
  reglasPaginas(),
  reglasDisponible(),
];
