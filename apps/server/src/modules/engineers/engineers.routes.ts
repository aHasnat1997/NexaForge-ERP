import { Router } from 'express';
import { EngineerController } from './engineers.controllers';
import { authGuard } from '../../middlewares/authGuard';

export const EngineerRoutes: Router = Router();

/**
 * @swagger
 * tags:
 *   name: Engineer
 *   description: Engineer management
 */

/**
 * @swagger
 * /engineers:
 *   get:
 *     summary: Get all engineers
 *     tags: [Engineer]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer }
 *       - in: query
 *         name: limit
 *         schema: { type: integer }
 *       - in: query
 *         name: search
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: List of engineers
 */
EngineerRoutes.get('/', authGuard('SUPER_ADMIN', 'ADMIN'), EngineerController.getAll);

/**
 * @swagger
 * /engineers/{id}:
 *   get:
 *     summary: Get engineers by ID
 *     tags: [Engineer]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Engineer details
 *       404:
 *         description: Not found
 */
EngineerRoutes.get('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), EngineerController.getById);

/**
 * @swagger
 * /engineers:
 *   post:
 *     summary: Create engineers
 *     tags: [Engineer]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       201:
 *         description: Created
 */
EngineerRoutes.post('/', authGuard('SUPER_ADMIN', 'ADMIN'), EngineerController.create);

/**
 * @swagger
 * /engineers/{id}:
 *   patch:
 *     summary: Update engineers
 *     tags: [Engineer]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Updated
 */
EngineerRoutes.patch('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), EngineerController.update);

/**
 * @swagger
 * /engineers/{id}:
 *   delete:
 *     summary: Delete engineers
 *     tags: [Engineer]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Deleted
 */
EngineerRoutes.delete('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), EngineerController.remove);
