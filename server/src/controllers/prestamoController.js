import * as prestamoService from '../services/prestamoService.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { buildPagination } from '../utils/pagination.js';

export const getPrestamos = asyncHandler(async (req, res) => {
  const { total, page, limit, data } = await prestamoService.getAll(req.query);
  res.json({ ...buildPagination(req, total, page, limit), data });
});

export const createPrestamo = asyncHandler(async (req, res) => {
  const prestamo = await prestamoService.create(req.body);
  res.status(201).json({ msg: 'Préstamo insertado', prestamo });
});
