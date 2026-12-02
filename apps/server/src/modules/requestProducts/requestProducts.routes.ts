import { Router } from 'express';
import { RequestProductsController } from './requestProducts.controllers';
import { authGuard } from '../../middlewares/authGuard';

export const RequestProductsRoutes: Router = Router();

/**
 * @swagger
 * tags:
 *   name: RequestProducts
 *   description: RequestProducts management
 */

/**
 * @swagger
 * /requestProducts:
 *   get:
 *     summary: Get all requestProducts
 *     tags: [RequestProducts]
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
 *         description: List of requestProducts
 */
RequestProductsRoutes.get('/', authGuard('SUPER_ADMIN', 'ADMIN'), RequestProductsController.getAll);

/**
 * @swagger
 * /requestProducts/{id}:
 *   get:
 *     summary: Get requestProducts by ID
 *     tags: [RequestProducts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: RequestProducts details
 *       404:
 *         description: Not found
 */
RequestProductsRoutes.get('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), RequestProductsController.getById);

/**
 * @swagger
 * /requestProducts:
 *   post:
 *     summary: Create requestProducts
 *     tags: [RequestProducts]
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
RequestProductsRoutes.post('/', authGuard('SUPER_ADMIN', 'ADMIN'), RequestProductsController.create);

/**
 * @swagger
 * /requestProducts/{id}:
 *   patch:
 *     summary: Update requestProducts
 *     tags: [RequestProducts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Updated
 */
RequestProductsRoutes.patch('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), RequestProductsController.update);

/**
 * @swagger
 * /requestProducts/{id}:
 *   delete:
 *     summary: Delete requestProducts
 *     tags: [RequestProducts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Deleted
 */
RequestProductsRoutes.delete('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), RequestProductsController.remove);
