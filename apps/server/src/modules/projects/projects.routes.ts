import { Router } from 'express';
import { ProjectController } from './projects.controllers';
import { authGuard } from '../../middlewares/authGuard';

export const ProjectRoutes: Router = Router();

/**
 * @swagger
 * tags:
 *   name: Project
 *   description: Project management
 */

/**
 * @swagger
 * /projects:
 *   get:
 *     summary: Get all projects
 *     tags: [Project]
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
 *         description: List of projects
 */
ProjectRoutes.get('/', authGuard('SUPER_ADMIN', 'ADMIN'), ProjectController.getAll);

/**
 * @swagger
 * /projects/{id}:
 *   get:
 *     summary: Get projects by ID
 *     tags: [Project]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Project details
 *       404:
 *         description: Not found
 */
ProjectRoutes.get('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), ProjectController.getById);

/**
 * @swagger
 * /projects:
 *   post:
 *     summary: Create projects
 *     tags: [Project]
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
ProjectRoutes.post('/', authGuard('SUPER_ADMIN', 'ADMIN'), ProjectController.create);

/**
 * @swagger
 * /projects/{id}:
 *   patch:
 *     summary: Update projects
 *     tags: [Project]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Updated
 */
ProjectRoutes.patch('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), ProjectController.update);

/**
 * @swagger
 * /projects/{id}:
 *   delete:
 *     summary: Delete projects
 *     tags: [Project]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Deleted
 */
ProjectRoutes.delete('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), ProjectController.remove);
