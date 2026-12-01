import { Router } from 'express';
import { getPrestamos, createPrestamo } from '../controllers/prestamoController.js';
import { listarPrestamosRules, crearPrestamoRules } from '../validators/prestamoValidators.js';
import { validate } from '../middlewares/validate.js';
import { authenticate, authorize } from '../middlewares/auth.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   - name: Préstamos
 *     description: Préstamos de libros a socios
 *
 * /prestamos:
 *   get:
 *     summary: Lista préstamos con paginación y filtros (solo admin)
 *     description: El libro y el socio vienen poblados con sus datos principales.
 *     tags: [Préstamos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - { in: query, name: page, schema: { type: integer, minimum: 1, default: 1 } }
 *       - { in: query, name: limit, schema: { type: integer, minimum: 1, maximum: 100, default: 20 } }
 *       - { in: query, name: sort, schema: { type: string, enum: [asc, desc] }, description: Orden por fecha de préstamo }
 *       - { in: query, name: libro, schema: { type: string }, description: ObjectId del libro }
 *       - { in: query, name: socio, schema: { type: string }, description: ObjectId del socio }
 *       - { in: query, name: devuelto, schema: { type: boolean } }
 *     responses:
 *       200:
 *         description: Lista paginada
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/PaginatedPrestamos' }
 *       400:
 *         description: Parámetros no válidos
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/ValidationError' }
 *       401:
 *         description: Falta el token o no es válido
 *       403:
 *         description: El usuario no es administrador
 */
router.get('/', authenticate, authorize('admin'), listarPrestamosRules, validate, getPrestamos);

/**
 * @swagger
 * /prestamos:
 *   post:
 *     summary: Crea un préstamo
 *     tags: [Préstamos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/PrestamoInput' }
 *     responses:
 *       201:
 *         description: Préstamo creado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg: { type: string, example: Préstamo insertado }
 *                 prestamo: { $ref: '#/components/schemas/Prestamo' }
 *       400:
 *         description: Error de validación
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/ValidationError' }
 *       401:
 *         description: Falta el token o no es válido
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 */
router.post('/', authenticate, crearPrestamoRules, validate, createPrestamo);

export default router;
