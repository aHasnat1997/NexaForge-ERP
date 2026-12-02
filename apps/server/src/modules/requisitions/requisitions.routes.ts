import { Router } from 'express';
import { RequisitionController } from './requisitions.controllers';
import { authGuard } from '../../middlewares/authGuard';

export const RequisitionRoutes: Router = Router();

/**
 * @swagger
 * tags:
 *   name: Requisition
 *   description: Requisition management
 */

/**
 * @swagger
 * /requisitions:
 *   get:
 *     summary: Get all requisitions
 *     tags: [Requisition]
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
 *         description: List of requisitions
 */
RequisitionRoutes.get('/', authGuard('SUPER_ADMIN', 'ADMIN'), RequisitionController.getAll);

/**
 * @swagger
 * /requisitions/{id}:
 *   get:
 *     summary: Get requisitions by ID
 *     tags: [Requisition]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Requisition details
 *       404:
 *         description: Not found
 */
RequisitionRoutes.get('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), RequisitionController.getById);

/**
 * @swagger
 * /requisitions:
 *   post:
 *     summary: Create requisitions
 *     tags: [Requisition]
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
RequisitionRoutes.post('/', authGuard('SUPER_ADMIN', 'ADMIN'), RequisitionController.create);

/**
 * @swagger
 * /requisitions/{id}:
 *   patch:
 *     summary: Update requisitions
 *     tags: [Requisition]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Updated
 */
RequisitionRoutes.patch('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), RequisitionController.update);

/**
 * @swagger
 * /requisitions/{id}:
 *   delete:
 *     summary: Delete requisitions
 *     tags: [Requisition]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Deleted
 */
RequisitionRoutes.delete('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), RequisitionController.remove);
