import { Prestamo } from '../models/Prestamo.js';
import { buildFilters } from '../utils/buildFilters.js';
import { getPagination } from '../utils/pagination.js';

export const getAll = async (query = {}) => {
  const { page, limit, skip } = getPagination(query);

  const filtro = buildFilters(query, { fields: ['libro', 'socio'] });
  if (query.devuelto === 'true' || query.devuelto === 'false') {
    filtro.devuelto = query.devuelto === 'true';
  }

  // ?sort=asc|desc ordena por fecha de préstamo (ASC por defecto)
  const orden = { fechaPrestamo: query.sort === 'desc' ? -1 : 1 };

  const [total, data] = await Promise.all([
    Prestamo.countDocuments(filtro),
    Prestamo.find(filtro)
      .sort(orden)
      .skip(skip)
      .limit(limit)
      .populate('libro', 'titulo autor')
      .populate('socio', 'nombre apellidos email'),
  ]);

  return { total, page, limit, data };
};

export const create = (data) => Prestamo.create(data);
