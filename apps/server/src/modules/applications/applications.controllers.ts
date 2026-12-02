import { Request, Response } from "express";
import handelAsyncReq from "../../utils/handelAsyncReq";
import successResponse from "../../utils/successResponse";
import { HTTPStatusCode } from "../../utils/httpCode";
import { ApplicationsService } from "./applications.services";

/**
 * Handles the request to create application information.
 * @param req - Express request object
 * @param res - Express response object
 */
const create = handelAsyncReq(async (req: Request, res: Response) => {
  // Retrieve the application information using the ApplicationsService
  const result = await ApplicationsService.create(req.user.id, req.body);

  // Send a success response with the retrieved application information
  successResponse(res, {
    message: 'Application created successfully.',
    data: result,
  }, HTTPStatusCode.Created);
});

/**
 * Handles the request to retrieve all application information.
 * @param req - Express request object
 * @param res - Express response object
 */
const getAll = handelAsyncReq(async (req: Request, res: Response) => {
  // Extract the query from the request
  const query = req.query;
  // Retrieve the application information using the ApplicationsService
  const result = await ApplicationsService.allInfo(query);

  // Send a success response with the retrieved application information
  successResponse(res, {
    message: 'All application found successfully.',
    mete: result.meta,
    data: result.result,
  }, HTTPStatusCode.Ok);
});

/**
 * Handles the request to retrieve all application for employee information.
 * @param req - Express request object
 * @param res - Express response object
 */
const getAllOfEmployee = handelAsyncReq(async (req: Request, res: Response) => {
  // Extract the query from the request
  const query = req.query;
  const userId = req.user.id;
  // Retrieve the application information using the ApplicationsService
  const result = await ApplicationsService.allInfoOfEmployee(userId, query);

  // Send a success response with the retrieved application information
  successResponse(res, {
    message: 'All your application found successfully.',
    mete: result.meta,
    data: result.result,
  }, HTTPStatusCode.Ok);
});

/**
 * Handles the request to retrieve single application information.
 * @param req - Express request object
 * @param res - Express response object
 */
const getSingle = handelAsyncReq(async (req: Request, res: Response) => {
  // Extract the application ID from the request parameters
  const id = req.params.id;

  // Retrieve the application information using the ApplicationsService
  const result = await ApplicationsService.singleInfo(id);

  // Send a success response with the retrieved application information
  successResponse(res, {
    message: 'Application info found successfully.',
    data: result,
  }, HTTPStatusCode.Ok);
});

/**
 * Handles the request to update application information.
 * @param req - Express request object
 * @param res - Express response object
 */
const updateStatus = handelAsyncReq(async (req: Request, res: Response) => {
  // Extract the application ID from the request parameters
  const applicationId = req.params.id;

  // Extract the update data from the request body
  const updateData = req.body;

  // Extract the admin user id data from the request body
  const adminId = req.user.id;

  // Retrieve the application information using the ApplicationsService
  const result = await ApplicationsService.declineOrAccept(adminId, applicationId, updateData);

  // Send a success response with the retrieved application information
  successResponse(res, {
    message: 'Application status update successfully.',
    data: result,
  }, HTTPStatusCode.Ok);
});

// Export the Application Controller with the defined methods
export const ApplicationController = {
  create,
  getAll,
  getAllOfEmployee,
  getSingle,
  updateStatus
};
