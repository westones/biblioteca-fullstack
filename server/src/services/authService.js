import { User } from '../models/User.js';

export const create = (data) => User.create(data);
export const findByEmail = (email) => User.findOne({ email }).select('+password');
export const findById = (id) => User.findById(id);
