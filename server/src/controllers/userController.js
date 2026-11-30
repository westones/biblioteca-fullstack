import { User } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

// GET /api/users - Lista todos los usuarios (solo Admin)
export const getAll = asyncHandler(async (req, res) => {
  const users = await User.find().select('-password');
  res.json({ users });
});

// GET /api/users/:id - Obtiene usuario por ID (Admin o propio)
export const getById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select('-password');
  if (!user) throw new ApiError(404, 'Usuario no encontrado');
  res.json({ user });
});

// PUT /api/users/:id - Actualiza usuario (Admin o propio, NO puede cambiar role)
export const update = asyncHandler(async (req, res) => {
  const { role, ...data } = req.body; // Ignorar role por seguridad

  const user = await User.findByIdAndUpdate(req.params.id, data, {
    returnDocument: 'after',
    runValidators: true,
  }).select('-password');

  if (!user) throw new ApiError(404, 'Usuario no encontrado');
  res.json({ user });
});

// DELETE /api/users/:id - Borra usuario (Admin o propio)
export const remove = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) throw new ApiError(404, 'Usuario no encontrado');
  res.json({ msg: 'Usuario eliminado' });
});