import { Router } from 'express';
import { CrewController } from './crews.controllers';
import { authGuard } from '../../middlewares/authGuard';

export const CrewRoutes: Router = Router();

/**
 * @swagger
 * tags:
 *   name: Crew
 *   description: Crew management
 */

/**
 * @swagger
 * /crews:
 *   get:
 *     summary: Get all crews
 *     tags: [Crew]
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
 *         description: List of crews
 */
CrewRoutes.get('/', authGuard('SUPER_ADMIN', 'ADMIN'), CrewController.getAll);

/**
 * @swagger
 * /crews/{id}:
 *   get:
 *     summary: Get crews by ID
 *     tags: [Crew]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Crew details
 *       404:
 *         description: Not found
 */
CrewRoutes.get('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), CrewController.getById);

/**
 * @swagger
 * /crews:
 *   post:
 *     summary: Create crews
 *     tags: [Crew]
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
CrewRoutes.post('/', authGuard('SUPER_ADMIN', 'ADMIN'), CrewController.create);

/**
 * @swagger
 * /crews/{id}:
 *   patch:
 *     summary: Update crews
 *     tags: [Crew]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Updated
 */
CrewRoutes.patch('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), CrewController.update);

/**
 * @swagger
 * /crews/{id}:
 *   delete:
 *     summary: Delete crews
 *     tags: [Crew]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Deleted
 */
CrewRoutes.delete('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), CrewController.remove);
