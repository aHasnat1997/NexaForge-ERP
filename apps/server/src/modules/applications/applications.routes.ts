import { Router } from 'express';
import { ApplicationController } from './applications.controllers';
import { authGuard } from '../../middlewares/authGuard';

export const ApplicationRoutes: Router = Router();

/**
 * @swagger
 * tags:
 *   name: Application
 *   description: Application management
 */

/**
 * @swagger
 * /applications:
 *   get:
 *     summary: Get all applications
 *     tags: [Application]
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
 *         description: List of applications
 */
ApplicationRoutes.get('/', authGuard('SUPER_ADMIN', 'ADMIN'), ApplicationController.getAll);

/**
 * @swagger
 * /applications/{id}:
 *   get:
 *     summary: Get applications by ID
 *     tags: [Application]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Application details
 *       404:
 *         description: Not found
 */
ApplicationRoutes.get('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), ApplicationController.getById);

/**
 * @swagger
 * /applications:
 *   post:
 *     summary: Create applications
 *     tags: [Application]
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
ApplicationRoutes.post('/', authGuard('SUPER_ADMIN', 'ADMIN'), ApplicationController.create);

/**
 * @swagger
 * /applications/{id}:
 *   patch:
 *     summary: Update applications
 *     tags: [Application]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Updated
 */
ApplicationRoutes.patch('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), ApplicationController.update);

/**
 * @swagger
 * /applications/{id}:
 *   delete:
 *     summary: Delete applications
 *     tags: [Application]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Deleted
 */
ApplicationRoutes.delete('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), ApplicationController.remove);
