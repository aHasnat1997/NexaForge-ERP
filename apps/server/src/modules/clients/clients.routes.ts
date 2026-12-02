import { Router } from 'express';
import { ClientController } from './clients.controllers';
import { authGuard } from '../../middlewares/authGuard';

export const ClientRoutes: Router = Router();

/**
 * @swagger
 * tags:
 *   name: Client
 *   description: Client management
 */

/**
 * @swagger
 * /clients:
 *   get:
 *     summary: Get all clients
 *     tags: [Client]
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
 *         description: List of clients
 */
ClientRoutes.get('/', authGuard('SUPER_ADMIN', 'ADMIN'), ClientController.getAll);

/**
 * @swagger
 * /clients/{id}:
 *   get:
 *     summary: Get clients by ID
 *     tags: [Client]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Client details
 *       404:
 *         description: Not found
 */
ClientRoutes.get('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), ClientController.getById);

/**
 * @swagger
 * /clients:
 *   post:
 *     summary: Create clients
 *     tags: [Client]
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
ClientRoutes.post('/', authGuard('SUPER_ADMIN', 'ADMIN'), ClientController.create);

/**
 * @swagger
 * /clients/{id}:
 *   patch:
 *     summary: Update clients
 *     tags: [Client]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Updated
 */
ClientRoutes.patch('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), ClientController.update);

/**
 * @swagger
 * /clients/{id}:
 *   delete:
 *     summary: Delete clients
 *     tags: [Client]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Deleted
 */
ClientRoutes.delete('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), ClientController.remove);
