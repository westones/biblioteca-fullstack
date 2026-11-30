import { Router } from 'express';
import { getLibros, getLibroById, createLibro, updateLibro, deleteLibro, deleteLibroCascada } from '../controllers/libroController.js';
import { listarLibrosRules, idLibroRules, crearLibroRules, actualizarLibroRules } from '../validators/libroValidators.js';
import { validate } from '../middlewares/validate.js';
import { authenticate } from '../middlewares/auth.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   - name: Libros
 *     description: Gestión de libros
 *
 * /libros:
 *   get:
 *     summary: Lista libros con paginación y filtros
 *     tags: [Libros]
 *     parameters:
 *       - { in: query, name: page, schema: { type: integer, minimum: 1, default: 1 } }
 *       - { in: query, name: limit, schema: { type: integer, minimum: 1, maximum: 100, default: 20 } }
 *       - { in: query, name: sort, schema: { type: string, enum: [asc, desc] }, description: Orden por título }
 *       - { in: query, name: q, schema: { type: string, maxLength: 100 }, description: Busca en el título }
 *       - { in: query, name: genero, schema: { type: string } }
 *       - { in: query, name: disponible, schema: { type: boolean } }
 *       - { in: query, name: anioPublicacion, schema: { type: integer, minimum: 0 } }
 *     responses:
 *       200:
 *         description: Lista paginada
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/PaginatedLibros' }
 *       400:
 *         description: Parámetros no válidos
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/ValidationError' }
 */
router.get('/', listarLibrosRules, validate, getLibros);

/**
 * @swagger
 * /libros/{id}:
 *   get:
 *     summary: Obtiene un libro por id
 *     tags: [Libros]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string, example: 64b7f1c2a1b2c3d4e5f60718 } }
 *     responses:
 *       200:
 *         description: Libro encontrado
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Libro' }
 *       400:
 *         description: El id no es válido
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/ValidationError' }
 *       404:
 *         description: Libro no encontrado
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 */
router.get('/:id', idLibroRules, validate, getLibroById);

/**
 * @swagger
 * /libros:
 *   post:
 *     summary: Crea un libro
 *     tags: [Libros]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/LibroInput' }
 *     responses:
 *       201:
 *         description: Libro creado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg: { type: string, example: Libro insertado }
 *                 libro: { $ref: '#/components/schemas/Libro' }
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
 *         description: Ya existe un libro con ese ISBN
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 */
router.post('/', authenticate, crearLibroRules, validate, createLibro);

/**
 * @swagger
 * /libros:
 *   put:
 *     summary: Actualiza un libro
 *     tags: [Libros]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/LibroUpdateInput' }
 *     responses:
 *       200:
 *         description: Libro modificado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg: { type: string, example: Libro modificado }
 *                 libro: { $ref: '#/components/schemas/Libro' }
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
 *         description: Libro no encontrado
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 */
router.put('/', authenticate, actualizarLibroRules, validate, updateLibro);

/**
 * @swagger
 * /libros/{id}/cascada:
 *   delete:
 *     summary: Borra un libro y todos sus préstamos
 *     description: Usa una transacción de MongoDB, así que necesita un replica set (Atlas lo es).
 *     tags: [Libros]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string, example: 64b7f1c2a1b2c3d4e5f60718 } }
 *     responses:
 *       200:
 *         description: Libro y préstamos borrados
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg: { type: string, example: Libro y sus préstamos borrados }
 *                 prestamosBorrados: { type: integer, example: 3 }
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
 *         description: Libro no encontrado
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 */
router.delete('/:id/cascada', authenticate, idLibroRules, validate, deleteLibroCascada);

/**
 * @swagger
 * /libros/{id}:
 *   delete:
 *     summary: Borra un libro
 *     tags: [Libros]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string, example: 64b7f1c2a1b2c3d4e5f60718 } }
 *     responses:
 *       204:
 *         description: Libro borrado, sin cuerpo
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
 *         description: Libro no encontrado
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 */
router.delete('/:id', authenticate, idLibroRules, validate, deleteLibro);

export default router;
