import { Router } from 'express';
import { MediaController } from './medias.controllers';
import { authGuard } from '../../middlewares/authGuard';

export const MediaRoutes: Router = Router();

/**
 * @swagger
 * tags:
 *   name: Media
 *   description: Media management
 */

/**
 * @swagger
 * /medias:
 *   get:
 *     summary: Get all medias
 *     tags: [Media]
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
 *         description: List of medias
 */
MediaRoutes.get('/', authGuard('SUPER_ADMIN', 'ADMIN'), MediaController.getAll);

/**
 * @swagger
 * /medias/{id}:
 *   get:
 *     summary: Get medias by ID
 *     tags: [Media]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Media details
 *       404:
 *         description: Not found
 */
MediaRoutes.get('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), MediaController.getById);

/**
 * @swagger
 * /medias:
 *   post:
 *     summary: Create medias
 *     tags: [Media]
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
MediaRoutes.post('/', authGuard('SUPER_ADMIN', 'ADMIN'), MediaController.create);

/**
 * @swagger
 * /medias/{id}:
 *   patch:
 *     summary: Update medias
 *     tags: [Media]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Updated
 */
MediaRoutes.patch('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), MediaController.update);

/**
 * @swagger
 * /medias/{id}:
 *   delete:
 *     summary: Delete medias
 *     tags: [Media]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Deleted
 */
MediaRoutes.delete('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), MediaController.remove);
