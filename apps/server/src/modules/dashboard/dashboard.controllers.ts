import { Request, Response } from "express";
import handelAsyncReq from "../../utils/handelAsyncReq";
import successResponse from "../../utils/successResponse";
import { HTTPStatusCode } from "../../utils/httpCode";
import { DashboardService } from "./dashboard.services";

/**
 * Handles the request to retrieve admin dashboard information.
 * @param req - Express request object
 * @param res - Express response object
 */
const admin = handelAsyncReq(async (req: Request, res: Response) => {
  // Retrieve the admin dashboard information using the DashboardService
  const result = await DashboardService.admin(req.user.id);

  // Send a success response with the retrieved dashboard information
  successResponse(res, {
    message: 'Admin dashboard retrieved successfully.',
    data: result,
  }, HTTPStatusCode.Ok);
});

/**
 * Handles the request to retrieve project-manager dashboard information.
 * @param req - Express request object
 * @param res - Express response object
 */
const projectManager = handelAsyncReq(async (req: Request, res: Response) => {
  // Retrieve the project-manager dashboard information using the DashboardService
  const result = await DashboardService.projectManager(req.user.id);

  // Send a success response with the retrieved dashboard information
  successResponse(res, {
    message: 'Project Manager dashboard retrieved successfully.',
    data: result,
  }, HTTPStatusCode.Ok);
});

/**
 * Handles the request to retrieve engineer dashboard information.
 * @param req - Express request object
 * @param res - Express response object
 */
const engineer = handelAsyncReq(async (req: Request, res: Response) => {
  // Retrieve the engineer dashboard information using the DashboardService
  const result = await DashboardService.engineer(req.user.id);

  // Send a success response with the retrieved dashboard information
  successResponse(res, {
    message: 'Engineer dashboard retrieved successfully.',
    data: result,
  }, HTTPStatusCode.Ok);
});

export const DashboardController = {
  admin,
  projectManager,
  engineer
};
