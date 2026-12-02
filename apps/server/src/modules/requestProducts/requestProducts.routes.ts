import { Router } from "express";
import { authGuard } from "../../middlewares/authGuard";
import validateRequest from "../../middlewares/validateRequest";
import { RequestProductsValidation } from "./requestProducts.validation";
import { RequestProductController } from "./requestProducts.controllers";

// Create a new instance of Express Router
export const RequestProductsRoutes = Router();

/**
 * Route to create a new requestProduct.
 * @route POST /create
 * @access Restricted to PROJECT_MANAGE and ENGINEER roles.
 * @middleware authGuard - Middleware to check if the user has ADMIN or SUPER_ADMIN role.
 * @middleware validateRequest - Middleware to validate the request body against the requestProductSchema.
 * @returns {void}
 */
RequestProductsRoutes.post(
  '/create',
  authGuard('PROJECT_MANAGER', 'ENGINEER'),
  validateRequest(RequestProductsValidation.requestProductsSchema),
  RequestProductController.create
);

/**
 * Route to get all requestProduct.
 * @route GET /all
 * @access Restricted to ADMIN and SUPER_ADMIN roles.
 * @middleware authGuard - Middleware to check if the user has ADMIN or SUPER_ADMIN role.
 * @returns {void}
 */
RequestProductsRoutes.get(
  '/all',
  authGuard('ADMIN', 'SUPER_ADMIN'),
  RequestProductController.getAll
);

/**
 * Route to get all requestProduct for employee.
 * @route GET /all
 * @access Restricted to PROJECT_MANAGER and ENGINEER roles.
 * @middleware authGuard - Middleware to check if the user has PROJECT_MANAGER and ENGINEER role.
 * @returns {void}
 */
RequestProductsRoutes.get(
  '/all/my',
  authGuard('PROJECT_MANAGER', 'ENGINEER'),
  RequestProductController.getAllOfEmployee
);

/**
 * Route to get a single requestProduct by ID.
 * @route GET /:id
 * @access Restricted to ADMIN and SUPER_ADMIN roles.
 * @middleware authGuard - Middleware to check if the user has ADMIN or SUPER_ADMIN role.
 * @param {string} id - The ID of the requestProduct to retrieve.
 * @returns {void}
 */
RequestProductsRoutes.get(
  '/:id',
  authGuard('ADMIN', 'SUPER_ADMIN'),
  RequestProductController.getSingle
);

/**
 * Route to update a single requestProduct by ID.
 * @route PATCH /:id/update
 * @access Restricted to ADMIN and SUPER_ADMIN roles.
 * @param {string} id - The ID of the requestProduct to update.
 * @middleware authGuard - Middleware to check if the user has ADMIN or SUPER_ADMIN role.
 * @middleware validateRequest - Middleware to validate the request body against the update schema.
 * @returns {void}
 */
RequestProductsRoutes.patch(
  '/:id/update/status',
  authGuard('ADMIN', 'SUPER_ADMIN'),
  validateRequest(RequestProductsValidation.requestProductsStatusSchema),
  RequestProductController.updateStatus
);
