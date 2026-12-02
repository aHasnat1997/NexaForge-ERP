import { Request, Response } from "express";
import handelAsyncReq from "../../utils/handelAsyncReq";
import successResponse from "../../utils/successResponse";
import { HTTPStatusCode } from "../../utils/httpCode";
import { RequisitionsService } from "./requisitions.services";

/**
 * Handles the request to create requisition information.
 * @param req - Express request object
 * @param res - Express response object
 */
const create = handelAsyncReq(async (req: Request, res: Response) => {
  // Retrieve the requisition information using the RequisitionsService
  const result = await RequisitionsService.create(req.user.id, req.body);

  // Send a success response with the retrieved requisition information
  successResponse(res, {
    message: 'Requisition created successfully.',
    data: result,
  }, HTTPStatusCode.Created);
});

/**
 * Handles the request to retrieve all requisition information.
 * @param req - Express request object
 * @param res - Express response object
 */
const getAll = handelAsyncReq(async (req: Request, res: Response) => {
  // Extract the query from the request
  const query = req.query;
  // Retrieve the requisition information using the RequisitionsService
  const result = await RequisitionsService.allInfo(query);

  // Send a success response with the retrieved requisition information
  successResponse(res, {
    message: 'All requisition found successfully.',
    mete: result.meta,
    data: result.result,
  }, HTTPStatusCode.Ok);
});

/**
 * Handles the request to retrieve all requisition for employee information.
 * @param req - Express request object
 * @param res - Express response object
 */
const getAllOfEmployee = handelAsyncReq(async (req: Request, res: Response) => {
  // Extract the query from the request
  const query = req.query;
  const userId = req.user.id;
  // Retrieve the requisition information using the RequisitionsService
  const result = await RequisitionsService.allInfoOfEmployee(userId, query);

  // Send a success response with the retrieved requisition information
  successResponse(res, {
    message: 'All your requisition found successfully.',
    mete: result.meta,
    data: result.result,
  }, HTTPStatusCode.Ok);
});

/**
 * Handles the request to retrieve single requisition information.
 * @param req - Express request object
 * @param res - Express response object
 */
const getSingle = handelAsyncReq(async (req: Request, res: Response) => {
  // Extract the requisition ID from the request parameters
  const id = req.params.id;

  // Retrieve the requisition information using the RequisitionsService
  const result = await RequisitionsService.singleInfo(id);

  // Send a success response with the retrieved requisition information
  successResponse(res, {
    message: 'Requisition info found successfully.',
    data: result,
  }, HTTPStatusCode.Ok);
});

/**
 * Handles the request to update requisition information.
 * @param req - Express request object
 * @param res - Express response object
 */
const updateStatus = handelAsyncReq(async (req: Request, res: Response) => {
  // Extract the requisition ID from the request parameters
  const id = req.params.id;

  // Extract the update data from the request body
  const updateData = req.body;

  // Extract the admin user id data from the request body
  const adminId = req.user.id;

  // Retrieve the requisition information using the RequisitionsService
  const result = await RequisitionsService.declineOrAccept(adminId, id, updateData);

  // Send a success response with the retrieved crew information
  successResponse(res, {
    message: 'Requisition status update successfully.',
    data: result,
  }, HTTPStatusCode.Ok);
});

// Export the Requisition Controller with the defined methods
export const RequisitionController = {
  create,
  getAll,
  getAllOfEmployee,
  getSingle,
  updateStatus
};
