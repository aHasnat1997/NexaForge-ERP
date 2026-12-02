import { Request, Response } from "express";
import handelAsyncReq from "../../utils/handelAsyncReq";
import successResponse from "../../utils/successResponse";
import { HTTPStatusCode } from "../../utils/httpCode";
import { AdminService } from "./admins.services";

/**
 * Handles the request to retrieve all employee information.
 * @param req - Express request object
 * @param res - Express response object
 */
const getAllEmployee = handelAsyncReq(async (req: Request, res: Response) => {
  // Extract the query from the request
  const query = req.query;
  // Retrieve the user's profile information using the AdminService
  const result = await AdminService.allEmployeesData(query);

  // Send a success response with the retrieved profile information
  successResponse(res, {
    message: 'All employee found successfully.',
    mete: result.meta,
    data: result.finalResult,
  }, HTTPStatusCode.Ok);
});

/**
 * Handles the request to retrieve single employee information.
 * @param req - Express request object
 * @param res - Express response object
 */
const getSingleEmployeeData = handelAsyncReq(async (req: Request, res: Response) => {
  // Extract the user ID from the request parameters
  const id = req.params.id as string;

  // Retrieve the user's profile information using the AdminService
  const result = await AdminService.singleEmployeeData(id as string);

  // Send a success response with the retrieved profile information
  successResponse(res, {
    message: 'Employee info found successfully.',
    data: result,
  }, HTTPStatusCode.Ok);
});

/**
 * Handles the request to retrieve all admin information.
 * @param req - Express request object
 * @param res - Express response object
 */
const getAll = handelAsyncReq(async (req: Request, res: Response) => {
  // Extract the query from the request
  const query = req.query;
  // Retrieve the user's profile information using the AdminService
  const result = await AdminService.allData(query);

  // Send a success response with the retrieved profile information
  successResponse(res, {
    message: 'All admin found successfully.',
    mete: result.meta,
    data: result.result,
  }, HTTPStatusCode.Ok);
});

/**
 * Handles the request to retrieve single admin information.
 * @param req - Express request object
 * @param res - Express response object
 */
const getSingle = handelAsyncReq(async (req: Request, res: Response) => {
  // Extract the admin ID from the request parameters
  const id = req.params.id as string;

  // Retrieve the user's profile information using the AdminService
  const result = await AdminService.singleData(id as string);

  // Send a success response with the retrieved profile information
  successResponse(res, {
    message: 'Admin info found successfully.',
    data: result,
  }, HTTPStatusCode.Ok);
});

/**
 * Handles the request to update admin information.
 * @param req - Express request object
 * @param res - Express response object
 */
const updateSingle = handelAsyncReq(async (req: Request, res: Response) => {
  // Extract the user ID from the request parameters
  const id = req.params.userId as string;

  // Extract the update data from the request body
  const updateData = req.body;

  // Retrieve the user's profile information using the AdminService
  const result = await AdminService.updateData(id, updateData);

  // Send a success response with the retrieved profile information
  successResponse(res, {
    message: 'Update admin info successfully.',
    data: result,
  }, HTTPStatusCode.Ok);
});

/**
 * Handles the request to create admin schedule information.
 * @param req - Express request object
 * @param res - Express response object
 */
const createAdminSchedule = handelAsyncReq(async (req: Request, res: Response) => {
  // Retrieve the user's profile information using the AdminService
  const result = await AdminService.createSchedule(req.user.profile.id, req.body);

  // Send a success response with the retrieved profile information
  successResponse(res, {
    message: 'Create admin schedule successful.',
    data: result,
  }, HTTPStatusCode.Created);
});

// Export the AdminController with the defined methods
export const AdminController = {
  getAllEmployee,
  getSingleEmployeeData,
  getAll,
  getSingle,
  updateSingle,
  createAdminSchedule
};
