import { Router } from 'express';
import { DashboardController } from './dashboard.controllers';
import { authGuard } from '../../middlewares/authGuard';

export const DashboardRoutes: Router = Router();

/**
 * @swagger
 * /dashboard:
 *   get:
 *     summary: Get dashboard statistics
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard stats including projects, employees, payments, requisitions counts
 */
DashboardRoutes.get('/', authGuard('SUPER_ADMIN', 'ADMIN'), DashboardController.getStats);

/**
 * @swagger
 * /dashboard/recent-activities:
 *   get:
 *     summary: Get recent activities feed
 *     tags: [Dashboard]
 */
DashboardRoutes.get('/recent-activities', authGuard('SUPER_ADMIN', 'ADMIN'), DashboardController.getRecentActivities);
