import * as socioService from '../services/socioService.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { buildPagination } from '../utils/pagination.js';

export const getSocios = asyncHandler(async (req, res) => {
  const { total, page, limit, data } = await socioService.getAll(req.query);
  res.json({ ...buildPagination(req, total, page, limit), data });
});

export const getSocioById = asyncHandler(async (req, res) => {
  const socio = await socioService.getById(req.params.id);
  if (!socio) throw new ApiError(404, 'Socio no encontrado');
  res.json(socio);
});

export const createSocio = asyncHandler(async (req, res) => {
  const socio = await socioService.create(req.body);
  res.status(201).json({ msg: 'Socio insertado', socio });
});

export const updateSocio = asyncHandler(async (req, res) => {
  const { id, ...datos } = req.body;
  const socio = await socioService.update(id, datos);
  if (!socio) throw new ApiError(404, 'Socio no encontrado');
  res.json({ msg: 'Socio modificado', socio });
});

export const deleteSocio = asyncHandler(async (req, res) => {
  const socio = await socioService.remove(req.params.id);
  if (!socio) throw new ApiError(404, 'Socio no encontrado');
  res.status(204).send(); // 204: sin contenido
});
