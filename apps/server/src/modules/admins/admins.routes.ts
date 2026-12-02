import { Router } from 'express';
import { AdminController } from './admins.controllers';
import { authGuard } from '../../middlewares/authGuard';

export const AdminRoutes: Router = Router();

/**
 * @swagger
 * tags:
 *   name: Admin
 *   description: Admin management
 */

/**
 * @swagger
 * /admins:
 *   get:
 *     summary: Get all admins
 *     tags: [Admin]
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
 *         description: List of admins
 */
AdminRoutes.get('/', authGuard('SUPER_ADMIN', 'ADMIN'), AdminController.getAll);

/**
 * @swagger
 * /admins/{id}:
 *   get:
 *     summary: Get admins by ID
 *     tags: [Admin]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Admin details
 *       404:
 *         description: Not found
 */
AdminRoutes.get('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), AdminController.getById);

/**
 * @swagger
 * /admins:
 *   post:
 *     summary: Create admins
 *     tags: [Admin]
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
AdminRoutes.post('/', authGuard('SUPER_ADMIN', 'ADMIN'), AdminController.create);

/**
 * @swagger
 * /admins/{id}:
 *   patch:
 *     summary: Update admins
 *     tags: [Admin]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Updated
 */
AdminRoutes.patch('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), AdminController.update);

/**
 * @swagger
 * /admins/{id}:
 *   delete:
 *     summary: Delete admins
 *     tags: [Admin]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Deleted
 */
AdminRoutes.delete('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), AdminController.remove);
