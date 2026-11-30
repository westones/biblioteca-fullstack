import * as libroService from '../services/libroService.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { buildPagination } from '../utils/pagination.js';

export const getLibros = asyncHandler(async (req, res) => {
  const { total, page, limit, data } = await libroService.getAll(req.query);
  res.json({ ...buildPagination(req, total, page, limit), data });
});

export const getLibroById = asyncHandler(async (req, res) => {
  const libro = await libroService.getById(req.params.id);
  if (!libro) throw new ApiError(404, 'Libro no encontrado');
  res.json(libro);
});

export const createLibro = asyncHandler(async (req, res) => {
  const libro = await libroService.create(req.body);
  res.status(201).json({ msg: 'Libro insertado', libro });
});

export const updateLibro = asyncHandler(async (req, res) => {
  const { id, ...datos } = req.body;
  const libro = await libroService.update(id, datos);
  if (!libro) throw new ApiError(404, 'Libro no encontrado');
  res.json({ msg: 'Libro modificado', libro });
});

export const deleteLibro = asyncHandler(async (req, res) => {
  const libro = await libroService.remove(req.params.id);
  if (!libro) throw new ApiError(404, 'Libro no encontrado');
  res.status(204).send(); // 204: sin contenido
});

// Endpoint con transacción: borra el libro y todos sus préstamos
export const deleteLibroCascada = asyncHandler(async (req, res) => {
  const { libro, prestamosBorrados } = await libroService.removeCascada(req.params.id);
  if (!libro) throw new ApiError(404, 'Libro no encontrado');
  res.json({ msg: 'Libro y sus préstamos borrados', prestamosBorrados });
});
