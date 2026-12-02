import { Router } from 'express';
import { UserController } from './users.controllers';
import { authGuard } from '../../middlewares/authGuard';
import { validateRequest } from '../../middlewares/validateRequest';
import {
  loginSchema,
  refreshTokenSchema,
  changePasswordSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from './users.validation';

export const UserRoutes: Router = Router();

/**
 * @swagger
 * /user/login:
 *   post:
 *     summary: User login
 *     tags: [Auth]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email: { type: string, format: email }
 *               password: { type: string, minLength: 8 }
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: Invalid credentials
 */
UserRoutes.post('/login', validateRequest(loginSchema), UserController.login);

/**
 * @swagger
 * /user/refresh-token:
 *   post:
 *     summary: Refresh access token
 *     tags: [Auth]
 *     security: []
 */
UserRoutes.post('/refresh-token', validateRequest(refreshTokenSchema), UserController.refreshToken);

/**
 * @swagger
 * /user/forgot-password:
 *   post:
 *     summary: Request password reset email
 *     tags: [Auth]
 *     security: []
 */
UserRoutes.post('/forgot-password', validateRequest(forgotPasswordSchema), UserController.forgotPassword);

/**
 * @swagger
 * /user/reset-password:
 *   post:
 *     summary: Reset password with token
 *     tags: [Auth]
 *     security: []
 */
UserRoutes.post('/reset-password', validateRequest(resetPasswordSchema), UserController.resetPassword);

/**
 * @swagger
 * /user/me:
 *   get:
 *     summary: Get current authenticated user
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User profile
 *       401:
 *         description: Unauthorized
 */
UserRoutes.get('/me', authGuard(), UserController.getMe);

/**
 * @swagger
 * /user/change-password:
 *   patch:
 *     summary: Change user password
 *     tags: [Auth]
 */
UserRoutes.patch(
  '/change-password',
  authGuard(),
  validateRequest(changePasswordSchema),
  UserController.changePassword
);

/**
 * @swagger
 * /user/update-profile:
 *   patch:
 *     summary: Update user profile
 *     tags: [Auth]
 */
UserRoutes.patch('/update-profile', authGuard(), UserController.updateProfile);
