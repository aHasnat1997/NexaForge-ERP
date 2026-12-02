import { Request, Response } from "express";
import handelAsyncReq from "../../utils/handelAsyncReq";
import successResponse from "../../utils/successResponse";
import { HTTPStatusCode } from "../../utils/httpCode";
import { RequestProductsService } from "./requestProducts.services";

/**
 * Handles the request to create requestProduct information.
 * @param req - Express request object
 * @param res - Express response object
 */
const create = handelAsyncReq(async (req: Request, res: Response) => {
  // Retrieve the requestProduct information using the RequestProductsService
  const result = await RequestProductsService.create(req.user.id, req.body);

  // Send a success response with the retrieved requestProduct information
  successResponse(res, {
    message: 'Product Request created successfully.',
    data: result,
  }, HTTPStatusCode.Created);
});

/**
 * Handles the request to retrieve all requestProduct information.
 * @param req - Express request object
 * @param res - Express response object
 */
const getAll = handelAsyncReq(async (req: Request, res: Response) => {
  // Extract the query from the request
  const query = req.query;
  // Retrieve the requestProduct information using the RequestProductsService
  const result = await RequestProductsService.allInfo(query);

  // Send a success response with the retrieved requestProduct information
  successResponse(res, {
    message: 'All product request found successfully.',
    mete: result.meta,
    data: result.result,
  }, HTTPStatusCode.Ok);
});

/**
 * Handles the request to retrieve all requestProduct for employee information.
 * @param req - Express request object
 * @param res - Express response object
 */
const getAllOfEmployee = handelAsyncReq(async (req: Request, res: Response) => {
  // Extract the query from the request
  const query = req.query;
  const userId = req.user.id;
  // Retrieve the requestProduct information using the RequestProductsService
  const result = await RequestProductsService.allInfoOfEmployee(userId, query);

  // Send a success response with the retrieved requestProduct information
  successResponse(res, {
    message: 'All your product request found successfully.',
    mete: result.meta,
    data: result.result,
  }, HTTPStatusCode.Ok);
});

/**
 * Handles the request to retrieve single requestProduct information.
 * @param req - Express request object
 * @param res - Express response object
 */
const getSingle = handelAsyncReq(async (req: Request, res: Response) => {
  // Extract the requestProduct ID from the request parameters
  const id = req.params.id;

  // Retrieve the requestProduct information using the RequestProductsService
  const result = await RequestProductsService.singleInfo(id);

  // Send a success response with the retrieved requestProduct information
  successResponse(res, {
    message: 'Product Request info found successfully.',
    data: result,
  }, HTTPStatusCode.Ok);
});

/**
 * Handles the request to update requestProduct information.
 * @param req - Express request object
 * @param res - Express response object
 */
const updateStatus = handelAsyncReq(async (req: Request, res: Response) => {
  // Extract the requestProduct ID from the request parameters
  const id = req.params.id;

  // Extract the update data from the request body
  const updateData = req.body;

  // Extract the admin user id data from the request body
  const adminId = req.user.id;

  // Retrieve the requestProduct information using the RequestProductsService
  const result = await RequestProductsService.declineOrAccept(adminId, id, updateData);

  // Send a success response with the retrieved crew information
  successResponse(res, {
    message: 'Product Request status update successfully.',
    data: result,
  }, HTTPStatusCode.Ok);
});

// Export the RequestProduct Controller with the defined methods
export const RequestProductController = {
  create,
  getAll,
  getAllOfEmployee,
  getSingle,
  updateStatus
};
