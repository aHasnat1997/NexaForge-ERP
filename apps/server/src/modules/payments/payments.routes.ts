import { Router } from "express";
import { authGuard } from "../../middlewares/authGuard";
import validateRequest from "../../middlewares/validateRequest";
import { PaymentValidation } from "./payments.validation";
import { PaymentController } from "./payments.controllers";

// Create a new instance of Express Router
export const PaymentRoutes = Router();

/**
 * Route to create a new payment.
 * @route POST /create
 * @access Restricted to PROJECT_MANAGE and ENGINEER roles.
 * @middleware authGuard - Middleware to check if the user has ADMIN or SUPER_ADMIN role.
 * @middleware validateRequest - Middleware to validate the request body against the paymentSchema.
 * @returns {void}
 */
PaymentRoutes.post(
  '/create',
  authGuard('PROJECT_MANAGER', 'ENGINEER'),
  validateRequest(PaymentValidation.paymentSchema),
  PaymentController.create
);

/**
 * Route to get all payment.
 * @route GET /all
 * @access Restricted to ADMIN and SUPER_ADMIN roles.
 * @middleware authGuard - Middleware to check if the user has ADMIN or SUPER_ADMIN role.
 * @returns {void}
 */
PaymentRoutes.get(
  '/all',
  authGuard('ADMIN', 'SUPER_ADMIN'),
  PaymentController.getAll
);

/**
 * Route to get all payment for employee.
 * @route GET /all
 * @access Restricted to PROJECT_MANAGER and ENGINEER roles.
 * @middleware authGuard - Middleware to check if the user has PROJECT_MANAGER and ENGINEER role.
 * @returns {void}
 */
PaymentRoutes.get(
  '/all/my',
  authGuard('PROJECT_MANAGER', 'ENGINEER'),
  PaymentController.getAllOfEmployee
);

/**
 * Route to get a single payment by ID.
 * @route GET /:id
 * @access Restricted to ADMIN and SUPER_ADMIN roles.
 * @middleware authGuard - Middleware to check if the user has ADMIN or SUPER_ADMIN role.
 * @param {string} id - The ID of the payment to retrieve.
 * @returns {void}
 */
PaymentRoutes.get(
  '/:id',
  authGuard('ADMIN', 'SUPER_ADMIN'),
  PaymentController.getSingle
);

/**
 * Route to update a single payment by ID.
 * @route PATCH /:id/update
 * @access Restricted to ADMIN and SUPER_ADMIN roles.
 * @param {string} id - The ID of the payment to update.
 * @middleware authGuard - Middleware to check if the user has ADMIN or SUPER_ADMIN role.
 * @middleware validateRequest - Middleware to validate the request body against the update schema.
 * @returns {void}
 */
PaymentRoutes.patch(
  '/:id/update/status',
  authGuard('ADMIN', 'SUPER_ADMIN'),
  validateRequest(PaymentValidation.paymentStatusSchema),
  PaymentController.updateStatus
);
