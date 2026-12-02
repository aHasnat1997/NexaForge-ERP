import { Router } from "express";
import { authGuard } from "../../middlewares/authGuard";
import validateRequest from "../../middlewares/validateRequest";
import { MediaController } from "./medias.controllers";
import { MediaValidation } from "./medias.validation";

export const MediaRoutes = Router();

/**
 * Route to create a new media.
 * @route POST /create
 * @access Restricted to SUPER_ADMIN, ADMIN, PROJECT_MANAGE and ENGINEER roles.
 * @middleware authGuard - Middleware to check if the user has SUPER_ADMIN, ADMIN, PROJECT_MANAGE and ENGINEER role.
 * @middleware validateRequest - Middleware to validate the request body against the mediaSchema.
 * @returns {void}
 */
MediaRoutes.post(
  "/create",
  authGuard("SUPER_ADMIN", "ADMIN"),
  validateRequest(MediaValidation.mediaSchema),
  MediaController.create
);

/**
 * Route to create a new media comment.
 * @route POST /:id/comment
 * @access Restricted to SUPER_ADMIN, ADMIN, PROJECT_MANAGE and ENGINEER roles.
 * @middleware authGuard - Middleware to check if the user has SUPER_ADMIN, ADMIN, PROJECT_MANAGE and ENGINEER role.
 * @middleware validateRequest - Middleware to validate the request body against the commentSchema.
 * @returns {void}
 */
MediaRoutes.post(
  "/:id/comment",
  authGuard("SUPER_ADMIN", "ADMIN", "PROJECT_MANAGER", "ENGINEER"),
  validateRequest(MediaValidation.commentSchema),
  MediaController.comment
);

/**
 * Route to get all media.
 * @route GET /all
 * @access Restricted to SUPER_ADMIN, ADMIN, PROJECT_MANAGE and ENGINEER roles.
 * @middleware authGuard - Middleware to check if the user has SUPER_ADMIN, ADMIN, PROJECT_MANAGE and ENGINEER role.
 * @returns {void}
 */
MediaRoutes.get(
  "/all",
  authGuard("SUPER_ADMIN", "ADMIN", "PROJECT_MANAGER", "ENGINEER"),
  MediaController.getAll
);

/**
 * Route to get a single media by ID.
 * @route GET /:id
 * @access Restricted to SUPER_ADMIN, ADMIN, PROJECT_MANAGE and ENGINEER roles.
 * @middleware authGuard - Middleware to check if the user has SUPER_ADMIN, ADMIN, PROJECT_MANAGE and ENGINEER role.
 * @param {string} id - The ID of the media to retrieve.
 * @returns {void}
 */
MediaRoutes.get(
  "/:id",
  authGuard("SUPER_ADMIN", "ADMIN", "PROJECT_MANAGER", "ENGINEER"),
  MediaController.getSingle
);

/**
 * Route to edit a single media by ID.
 * @route PATCH /:id
 * @access Restricted to SUPER_ADMIN, ADMIN, PROJECT_MANAGE and ENGINEER roles.
 * @middleware authGuard - Middleware to check if the user has SUPER_ADMIN, ADMIN, PROJECT_MANAGE and ENGINEER role.
 * @param {string} id - The ID of the media to retrieve.
 * @returns {void}
 */
MediaRoutes.patch(
  "/:id",
  authGuard("SUPER_ADMIN", "ADMIN", "PROJECT_MANAGER", "ENGINEER"),
  MediaController.editOne
);

/**
 * Route to delete a single media by ID.
 * @route DELETE /:id
 * @access Restricted to SUPER_ADMIN, ADMIN, PROJECT_MANAGE and ENGINEER roles.
 * @middleware authGuard - Middleware to check if the user has SUPER_ADMIN, ADMIN, PROJECT_MANAGE and ENGINEER role.
 * @param {string} id - The ID of the media to retrieve.
 * @returns {void}
 */
MediaRoutes.delete(
  "/:id",
  authGuard("SUPER_ADMIN", "ADMIN", "PROJECT_MANAGER", "ENGINEER"),
  MediaController.deleteOne
);

/**
 * Route to delete a single media comment by ID.
 * @route DELETE /:id/comment
 * @access Restricted to SUPER_ADMIN, ADMIN, PROJECT_MANAGE and ENGINEER roles.
 * @middleware authGuard - Middleware to check if the user has SUPER_ADMIN, ADMIN, PROJECT_MANAGE and ENGINEER role.
 * @param {string} id - The ID of the media to retrieve.
 * @returns {void}
 */
MediaRoutes.delete(
  "/:id/comment",
  authGuard("SUPER_ADMIN", "ADMIN", "PROJECT_MANAGER", "ENGINEER"),
  MediaController.deleteComment
);
