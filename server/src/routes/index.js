import { Router } from 'express';
import libroRoutes from './libroRoutes.js';
import socioRoutes from './socioRoutes.js';
import prestamoRoutes from './prestamoRoutes.js';
import authRoutes from './authRoutes.js';
import userRoutes from './userRoutes.js';

const router = Router();
router.use('/api/auth', authRoutes);
router.use('/api/users', userRoutes);
router.use('/libros', libroRoutes);
router.use('/socios', socioRoutes);
router.use('/prestamos', prestamoRoutes);
export default router;
