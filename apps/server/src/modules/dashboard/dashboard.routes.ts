import { Router } from "express";
import { authGuard } from "../../middlewares/authGuard";
import { DashboardController } from "./dashboard.controllers";

export const DashboardRoutes = Router();

/**
 * Route to get admin dashboard data.
 * @route GET /all
 * @access Restricted to SUPER_ADMIN and ADMIN roles.
 * @middleware authGuard - Middleware to check if the user has SUPER_ADMIN or ADMIN role.
 * @returns {void}
 */
DashboardRoutes.get(
  '/admin',
  authGuard('SUPER_ADMIN', 'ADMIN'),
  DashboardController.admin
);

/**
 * Route to get project-manager dashboard data.
 * @route GET /all
 * @access Restricted to PROJECT_MANAGER roles.
 * @middleware authGuard - Middleware to check if the user has PROJECT_MANAGER role.
 * @returns {void}
 */
DashboardRoutes.get(
  '/project-manager',
  authGuard('PROJECT_MANAGER'),
  DashboardController.projectManager
);

/**
 * Route to get engineer dashboard data.
 * @route GET /all
 * @access Restricted to ENGINEER roles.
 * @middleware authGuard - Middleware to check if the user has ENGINEER role.
 * @returns {void}
 */
DashboardRoutes.get(
  '/engineer',
  authGuard('ENGINEER'),
  DashboardController.engineer
);
