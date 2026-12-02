import { Router } from "express";
import { authGuard } from "../../middlewares/authGuard";
import validateRequest from "../../middlewares/validateRequest";
import { ApplicationsValidation } from "./applications.validation";
import { ApplicationController } from "./applications.controllers";

// Create a new instance of Express Router
export const ApplicationRoutes = Router();

/**
 * Route to create a new application.
 * @route POST /create
 * @access Restricted to PROJECT_MANAGE and ENGINEER roles.
 * @middleware authGuard - Middleware to check if the user has ADMIN or SUPER_ADMIN role.
 * @middleware validateRequest - Middleware to validate the request body against the crewSchema.
 * @returns {void}
 */
ApplicationRoutes.post(
  '/create',
  authGuard('PROJECT_MANAGER', 'ENGINEER'),
  validateRequest(ApplicationsValidation.applicationSchema),
  ApplicationController.create
);

/**
 * Route to get all application.
 * @route GET /all
 * @access Restricted to ADMIN and SUPER_ADMIN roles.
 * @middleware authGuard - Middleware to check if the user has ADMIN or SUPER_ADMIN role.
 * @returns {void}
 */
ApplicationRoutes.get(
  '/all',
  authGuard('ADMIN', 'SUPER_ADMIN'),
  ApplicationController.getAll
);

/**
 * Route to get all application for employee.
 * @route GET /all
 * @access Restricted to PROJECT_MANAGER and ENGINEER roles.
 * @middleware authGuard - Middleware to check if the user has PROJECT_MANAGER and ENGINEER role.
 * @returns {void}
 */
ApplicationRoutes.get(
  '/all/my',
  authGuard('PROJECT_MANAGER', 'ENGINEER'),
  ApplicationController.getAllOfEmployee
);

/**
 * Route to get a single application by ID.
 * @route GET /:id
 * @access Restricted to ADMIN and SUPER_ADMIN roles.
 * @middleware authGuard - Middleware to check if the user has ADMIN or SUPER_ADMIN role.
 * @param {string} id - The ID of the crew to retrieve.
 * @returns {void}
 */
ApplicationRoutes.get(
  '/:id',
  authGuard('ADMIN', 'SUPER_ADMIN'),
  ApplicationController.getSingle
);

/**
 * Route to update a single application by ID.
 * @route PATCH /:id/update
 * @access Restricted to ADMIN and SUPER_ADMIN roles.
 * @param {string} id - The ID of the application to update.
 * @middleware authGuard - Middleware to check if the user has ADMIN or SUPER_ADMIN role.
 * @middleware validateRequest - Middleware to validate the request body against the update schema.
 * @returns {void}
 */
ApplicationRoutes.patch(
  '/:id/update/status',
  authGuard('ADMIN', 'SUPER_ADMIN'),
  validateRequest(ApplicationsValidation.applicationStatusSchema),
  ApplicationController.updateStatus
);
