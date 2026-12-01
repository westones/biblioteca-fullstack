import { Router } from 'express';
import { getSocios, getSocioById, createSocio, updateSocio, deleteSocio } from '../controllers/socioController.js';
import { listarSociosRules, idSocioRules, crearSocioRules, actualizarSocioRules } from '../validators/socioValidators.js';
import { validate } from '../middlewares/validate.js';
import { authenticate, authorize } from '../middlewares/auth.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   - name: Socios
 *     description: Gestión de socios
 *
 * /socios:
 *   get:
 *     summary: Lista socios con paginación y filtros (solo admin)
 *     tags: [Socios]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - { in: query, name: page, schema: { type: integer, minimum: 1, default: 1 } }
 *       - { in: query, name: limit, schema: { type: integer, minimum: 1, maximum: 100, default: 20 } }
 *       - { in: query, name: sort, schema: { type: string, enum: [asc, desc] }, description: Orden por nombre }
 *       - { in: query, name: q, schema: { type: string, maxLength: 100 }, description: Busca en el nombre }
 *       - { in: query, name: tipo, schema: { type: string, enum: [estudiante, profesor, general] } }
 *       - { in: query, name: activo, schema: { type: boolean } }
 *     responses:
 *       200:
 *         description: Lista paginada
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/PaginatedSocios' }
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
router.get('/', authenticate, authorize('admin'), listarSociosRules, validate, getSocios);

/**
 * @swagger
 * /socios/{id}:
 *   get:
 *     summary: Obtiene un socio por id (solo admin)
 *     tags: [Socios]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string, example: 64b7f1c2a1b2c3d4e5f60719 } }
 *     responses:
 *       200:
 *         description: Socio encontrado
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Socio' }
 *       400:
 *         description: El id no es válido
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/ValidationError' }
 *       401:
 *         description: Falta el token o no es válido
 *       403:
 *         description: El usuario no es administrador
 *       404:
 *         description: Socio no encontrado
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 */
router.get('/:id', authenticate, authorize('admin'), idSocioRules, validate, getSocioById);

/**
 * @swagger
 * /socios:
 *   post:
 *     summary: Crea un socio (solo admin)
 *     description: El código de socio se genera solo.
 *     tags: [Socios]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/SocioInput' }
 *     responses:
 *       201:
 *         description: Socio creado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg: { type: string, example: Socio insertado }
 *                 socio: { $ref: '#/components/schemas/Socio' }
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
 *       409:
 *         description: Ya existe un socio con ese email
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 */
router.post('/', authenticate, authorize('admin'), crearSocioRules, validate, createSocio);

/**
 * @swagger
 * /socios:
 *   put:
 *     summary: Actualiza un socio (solo admin)
 *     tags: [Socios]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/SocioUpdateInput' }
 *     responses:
 *       200:
 *         description: Socio modificado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg: { type: string, example: Socio modificado }
 *                 socio: { $ref: '#/components/schemas/Socio' }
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
 *       404:
 *         description: Socio no encontrado
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 */
router.put('/', authenticate, authorize('admin'), actualizarSocioRules, validate, updateSocio);

/**
 * @swagger
 * /socios/{id}:
 *   delete:
 *     summary: Borra un socio (solo admin)
 *     tags: [Socios]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string, example: 64b7f1c2a1b2c3d4e5f60719 } }
 *     responses:
 *       204:
 *         description: Socio borrado, sin cuerpo
 *       400:
 *         description: El id no es válido
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/ValidationError' }
 *       401:
 *         description: Falta el token o no es válido
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 *       404:
 *         description: Socio no encontrado
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 */
router.delete('/:id', authenticate, authorize('admin'), idSocioRules, validate, deleteSocio);

export default router;
