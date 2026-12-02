import { Request, Response } from "express";
import handelAsyncReq from "../../utils/handelAsyncReq";
import successResponse from "../../utils/successResponse";
import { HTTPStatusCode } from "../../utils/httpCode";
import { PaymentsService } from "./payments.services";

/**
 * Handles the request to create payment information.
 * @param req - Express request object
 * @param res - Express response object
 */
const create = handelAsyncReq(async (req: Request, res: Response) => {
  // Retrieve the payment information using the PaymentsService
  const result = await PaymentsService.create(req.user.id, req.body);

  // Send a success response with the retrieved payment information
  successResponse(res, {
    message: 'Payment created successfully.',
    data: result,
  }, HTTPStatusCode.Created);
});

/**
 * Handles the request to retrieve all payment information.
 * @param req - Express request object
 * @param res - Express response object
 */
const getAll = handelAsyncReq(async (req: Request, res: Response) => {
  // Extract the query from the request
  const query = req.query;
  // Retrieve the payment information using the PaymentsService
  const result = await PaymentsService.allInfo(query);

  // Send a success response with the retrieved payment information
  successResponse(res, {
    message: 'All payment found successfully.',
    mete: result.meta,
    data: result.result,
  }, HTTPStatusCode.Ok);
});

/**
 * Handles the request to retrieve all payment for employee information.
 * @param req - Express request object
 * @param res - Express response object
 */
const getAllOfEmployee = handelAsyncReq(async (req: Request, res: Response) => {
  // Extract the query from the request
  const query = req.query;
  const userId = req.user.id;
  // Retrieve the payment information using the PaymentsService
  const result = await PaymentsService.allInfoOfEmployee(userId, query);

  // Send a success response with the retrieved payment information
  successResponse(res, {
    message: 'All your payment found successfully.',
    mete: result.meta,
    data: result.result,
  }, HTTPStatusCode.Ok);
});

/**
 * Handles the request to retrieve single payment information.
 * @param req - Express request object
 * @param res - Express response object
 */
const getSingle = handelAsyncReq(async (req: Request, res: Response) => {
  // Extract the payment ID from the request parameters
  const id = req.params.id;

  // Retrieve the payment information using the PaymentsService
  const result = await PaymentsService.singleInfo(id);

  // Send a success response with the retrieved payment information
  successResponse(res, {
    message: 'Payment info found successfully.',
    data: result,
  }, HTTPStatusCode.Ok);
});

/**
 * Handles the request to update payment information.
 * @param req - Express request object
 * @param res - Express response object
 */
const updateStatus = handelAsyncReq(async (req: Request, res: Response) => {
  // Extract the payment ID from the request parameters
  const id = req.params.id;

  // Extract the update data from the request body
  const updateData = req.body;

  // Extract the admin user id data from the request body
  const adminId = req.user.id;

  // Retrieve the payment information using the PaymentsService
  const result = await PaymentsService.declineOrAccept(adminId, id, updateData);

  // Send a success response with the retrieved crew information
  successResponse(res, {
    message: 'Payment status update successfully.',
    data: result,
  }, HTTPStatusCode.Ok);
});

// Export the Payment Controller with the defined methods
export const PaymentController = {
  create,
  getAll,
  getAllOfEmployee,
  getSingle,
  updateStatus
};
