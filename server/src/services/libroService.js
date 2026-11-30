import mongoose from 'mongoose';
import { Libro } from '../models/Libro.js';
import { Prestamo } from '../models/Prestamo.js';
import { buildFilters } from '../utils/buildFilters.js';
import { getPagination } from '../utils/pagination.js';

// returnDocument: 'after' devuelve el documento ya modificado (equivalente a new: true en Mongoose 9)
const updateOptions = { returnDocument: 'after', runValidators: true };

// Devuelve la colección paginada y filtrada; el controlador añade meta y links
export const getAll = async (query = {}) => {
  const { page, limit, skip } = getPagination(query);

  const filtro = buildFilters(query, { textField: 'titulo', fields: ['genero'] });
  if (query.disponible === 'true' || query.disponible === 'false') {
    filtro.disponible = query.disponible === 'true';
  }
  const anio = Number(query.anioPublicacion);
  if (query.anioPublicacion && Number.isInteger(anio)) filtro.anioPublicacion = anio;

  // ?sort=asc|desc ordena por título (ASC por defecto)
  const orden = { titulo: query.sort === 'desc' ? -1 : 1 };

  const [total, data] = await Promise.all([
    Libro.countDocuments(filtro),
    Libro.find(filtro).sort(orden).skip(skip).limit(limit),
  ]);

  return { total, page, limit, data };
};

export const getById = (id) => Libro.findById(id);
export const create = (data) => Libro.create(data);
export const update = (id, data) => Libro.findByIdAndUpdate(id, data, updateOptions);
export const remove = (id) => Libro.findByIdAndDelete(id);

// Borrado en cascada con TRANSACCIÓN: libro + sus préstamos de forma atómica.
// Requiere MongoDB en replica set (Atlas lo es; un mongod standalone local no).
export const removeCascada = async (id) => {
  const session = await mongoose.startSession();
  try {
    let libro = null;
    let prestamosBorrados = 0;

    await session.withTransaction(async () => {
      libro = await Libro.findById(id).session(session);
      if (!libro) return;

      const resultado = await Prestamo.deleteMany({ libro: id }, { session });
      prestamosBorrados = resultado.deletedCount ?? 0;
      await Libro.findByIdAndDelete(id, { session });
    });

    return { libro, prestamosBorrados };
  } finally {
    await session.endSession();
  }
};
