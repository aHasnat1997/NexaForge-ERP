import { Router } from "express";
import { authGuard } from "../../middlewares/authGuard";
import validateRequest from "../../middlewares/validateRequest";
import { RequisitionsValidation } from "./requisitions.validation";
import { RequisitionController } from "./requisitions.controllers";

// Create a new instance of Express Router
export const RequisitionRoutes = Router();

/**
 * Route to create a new requisition.
 * @route POST /create
 * @access Restricted to PROJECT_MANAGE and ENGINEER roles.
 * @middleware authGuard - Middleware to check if the user has ADMIN or SUPER_ADMIN role.
 * @middleware validateRequest - Middleware to validate the request body against the requisitionSchema.
 * @returns {void}
 */
RequisitionRoutes.post(
  '/create',
  authGuard('PROJECT_MANAGER', 'ENGINEER'),
  validateRequest(RequisitionsValidation.requisitionSchema),
  RequisitionController.create
);

/**
 * Route to get all requisition.
 * @route GET /all
 * @access Restricted to ADMIN and SUPER_ADMIN roles.
 * @middleware authGuard - Middleware to check if the user has ADMIN or SUPER_ADMIN role.
 * @returns {void}
 */
RequisitionRoutes.get(
  '/all',
  authGuard('ADMIN', 'SUPER_ADMIN'),
  RequisitionController.getAll
);

/**
 * Route to get all requisition for employee.
 * @route GET /all
 * @access Restricted to PROJECT_MANAGER and ENGINEER roles.
 * @middleware authGuard - Middleware to check if the user has PROJECT_MANAGER and ENGINEER role.
 * @returns {void}
 */
RequisitionRoutes.get(
  '/all/my',
  authGuard('PROJECT_MANAGER', 'ENGINEER'),
  RequisitionController.getAllOfEmployee
);

/**
 * Route to get a single requisition by ID.
 * @route GET /:id
 * @access Restricted to ADMIN and SUPER_ADMIN roles.
 * @middleware authGuard - Middleware to check if the user has ADMIN or SUPER_ADMIN role.
 * @param {string} id - The ID of the requisition to retrieve.
 * @returns {void}
 */
RequisitionRoutes.get(
  '/:id',
  authGuard('ADMIN', 'SUPER_ADMIN'),
  RequisitionController.getSingle
);

/**
 * Route to update a single requisition by ID.
 * @route PATCH /:id/update
 * @access Restricted to ADMIN and SUPER_ADMIN roles.
 * @param {string} id - The ID of the requisition to update.
 * @middleware authGuard - Middleware to check if the user has ADMIN or SUPER_ADMIN role.
 * @middleware validateRequest - Middleware to validate the request body against the update schema.
 * @returns {void}
 */
RequisitionRoutes.patch(
  '/:id/update/status',
  authGuard('ADMIN', 'SUPER_ADMIN'),
  validateRequest(RequisitionsValidation.requisitionStatusSchema),
  RequisitionController.updateStatus
);
