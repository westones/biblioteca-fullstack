import { Socio } from '../models/Socio.js';
import { buildFilters } from '../utils/buildFilters.js';
import { getPagination } from '../utils/pagination.js';

const updateOptions = { returnDocument: 'after', runValidators: true };

export const getAll = async (query = {}) => {
  const { page, limit, skip } = getPagination(query);

  const filtro = buildFilters(query, { textField: 'nombre', fields: ['tipo'] });
  if (query.activo === 'true' || query.activo === 'false') {
    filtro.activo = query.activo === 'true';
  }

  // ?sort=asc|desc ordena por nombre (ASC por defecto)
  const orden = { nombre: query.sort === 'desc' ? -1 : 1 };

  const [total, data] = await Promise.all([
    Socio.countDocuments(filtro),
    Socio.find(filtro).sort(orden).skip(skip).limit(limit),
  ]);

  return { total, page, limit, data };
};

export const getById = (id) => Socio.findById(id);
export const create = (data) => Socio.create(data);
export const update = (id, data) => Socio.findByIdAndUpdate(id, data, updateOptions);
export const remove = (id) => Socio.findByIdAndDelete(id);
