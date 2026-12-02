import { Router } from 'express';
import { ProductController } from './products.controllers';
import { authGuard } from '../../middlewares/authGuard';

export const ProductRoutes: Router = Router();

/**
 * @swagger
 * tags:
 *   name: Product
 *   description: Product management
 */

/**
 * @swagger
 * /products:
 *   get:
 *     summary: Get all products
 *     tags: [Product]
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
 *         description: List of products
 */
ProductRoutes.get('/', authGuard('SUPER_ADMIN', 'ADMIN'), ProductController.getAll);

/**
 * @swagger
 * /products/{id}:
 *   get:
 *     summary: Get products by ID
 *     tags: [Product]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Product details
 *       404:
 *         description: Not found
 */
ProductRoutes.get('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), ProductController.getById);

/**
 * @swagger
 * /products:
 *   post:
 *     summary: Create products
 *     tags: [Product]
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
ProductRoutes.post('/', authGuard('SUPER_ADMIN', 'ADMIN'), ProductController.create);

/**
 * @swagger
 * /products/{id}:
 *   patch:
 *     summary: Update products
 *     tags: [Product]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Updated
 */
ProductRoutes.patch('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), ProductController.update);

/**
 * @swagger
 * /products/{id}:
 *   delete:
 *     summary: Delete products
 *     tags: [Product]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Deleted
 */
ProductRoutes.delete('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), ProductController.remove);
