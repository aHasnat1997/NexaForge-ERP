import { Router } from 'express';
import { ProjectManagerController } from './projectManagers.controllers';
import { authGuard } from '../../middlewares/authGuard';

export const ProjectManagerRoutes: Router = Router();

/**
 * @swagger
 * tags:
 *   name: ProjectManager
 *   description: ProjectManager management
 */

/**
 * @swagger
 * /projectManagers:
 *   get:
 *     summary: Get all projectManagers
 *     tags: [ProjectManager]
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
 *         description: List of projectManagers
 */
ProjectManagerRoutes.get('/', authGuard('SUPER_ADMIN', 'ADMIN'), ProjectManagerController.getAll);

/**
 * @swagger
 * /projectManagers/{id}:
 *   get:
 *     summary: Get projectManagers by ID
 *     tags: [ProjectManager]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: ProjectManager details
 *       404:
 *         description: Not found
 */
ProjectManagerRoutes.get('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), ProjectManagerController.getById);

/**
 * @swagger
 * /projectManagers:
 *   post:
 *     summary: Create projectManagers
 *     tags: [ProjectManager]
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
ProjectManagerRoutes.post('/', authGuard('SUPER_ADMIN', 'ADMIN'), ProjectManagerController.create);

/**
 * @swagger
 * /projectManagers/{id}:
 *   patch:
 *     summary: Update projectManagers
 *     tags: [ProjectManager]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Updated
 */
ProjectManagerRoutes.patch('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), ProjectManagerController.update);

/**
 * @swagger
 * /projectManagers/{id}:
 *   delete:
 *     summary: Delete projectManagers
 *     tags: [ProjectManager]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Deleted
 */
ProjectManagerRoutes.delete('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), ProjectManagerController.remove);
