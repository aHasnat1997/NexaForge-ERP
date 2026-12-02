import { Router } from 'express';
import { PaymentController } from './payments.controllers';
import { authGuard } from '../../middlewares/authGuard';

export const PaymentRoutes: Router = Router();

/**
 * @swagger
 * tags:
 *   name: Payment
 *   description: Payment management
 */

/**
 * @swagger
 * /payments:
 *   get:
 *     summary: Get all payments
 *     tags: [Payment]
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
 *         description: List of payments
 */
PaymentRoutes.get('/', authGuard('SUPER_ADMIN', 'ADMIN'), PaymentController.getAll);

/**
 * @swagger
 * /payments/{id}:
 *   get:
 *     summary: Get payments by ID
 *     tags: [Payment]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Payment details
 *       404:
 *         description: Not found
 */
PaymentRoutes.get('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), PaymentController.getById);

/**
 * @swagger
 * /payments:
 *   post:
 *     summary: Create payments
 *     tags: [Payment]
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
PaymentRoutes.post('/', authGuard('SUPER_ADMIN', 'ADMIN'), PaymentController.create);

/**
 * @swagger
 * /payments/{id}:
 *   patch:
 *     summary: Update payments
 *     tags: [Payment]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Updated
 */
PaymentRoutes.patch('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), PaymentController.update);

/**
 * @swagger
 * /payments/{id}:
 *   delete:
 *     summary: Delete payments
 *     tags: [Payment]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Deleted
 */
PaymentRoutes.delete('/:id', authGuard('SUPER_ADMIN', 'ADMIN'), PaymentController.remove);
