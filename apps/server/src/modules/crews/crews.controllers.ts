import { Request, Response } from "express";
import handelAsyncReq from "../../utils/handelAsyncReq";
import successResponse from "../../utils/successResponse";
import { HTTPStatusCode } from "../../utils/httpCode";
import { CrewService } from "./crews.services";

/**
 * Handles the request to create crew information.
 * @param req - Express request object
 * @param res - Express response object
 */
const create = handelAsyncReq(async (req: Request, res: Response) => {
  // Retrieve the user's profile information using the CrewService
  const result = await CrewService.create(req.body);

  // Send a success response with the retrieved profile information
  successResponse(res, {
    message: 'Crew created successfully.',
    data: result,
  }, HTTPStatusCode.Created);
});

/**
 * Handles the request to retrieve all crew information.
 * @param req - Express request object
 * @param res - Express response object
 */
const getAll = handelAsyncReq(async (req: Request, res: Response) => {
  // Extract the query from the request
  const query = req.query;
  // Retrieve the user's profile information using the CrewService
  const result = await CrewService.allInfo(query);

  // Send a success response with the retrieved profile information
  successResponse(res, {
    message: 'All crew found successfully.',
    mete: result.meta,
    data: result.result,
  }, HTTPStatusCode.Ok);
});

/**
 * Handles the request to retrieve single crew information.
 * @param req - Express request object
 * @param res - Express response object
 */
const getSingle = handelAsyncReq(async (req: Request, res: Response) => {
  // Extract the crew ID from the request parameters
  const id = req.params.id as string;

  // Retrieve the user's profile information using the UserService
  const result = await CrewService.singleInfo(id);

  // Send a success response with the retrieved profile information
  successResponse(res, {
    message: 'Crew info found successfully.',
    data: result,
  }, HTTPStatusCode.Ok);
});

/**
 * Handles the request to update crew information.
 * @param req - Express request object
 * @param res - Express response object
 */
const updateSingle = handelAsyncReq(async (req: Request, res: Response) => {
  // Extract the crew ID from the request parameters
  const id = req.params.id as string;

  // Extract the update data from the request body
  const updateData = req.body;

  // Retrieve the crew's information using the CrewService
  const result = await CrewService.updateInfo(id, updateData);

  // Send a success response with the retrieved crew information
  successResponse(res, {
    message: 'Update crew info successfully.',
    data: result,
  }, HTTPStatusCode.Ok);
});

/**
 * Handles the request to assign crew.
 * @param req - Express request object
 * @param res - Express response object
 */
const assignCrew = handelAsyncReq(async (req: Request, res: Response) => {
  // Extract the product ID from the request parameters
  const productId = req.body.productId as string;

  // Extract the update crew ID's array from the request body
  const crewIds = req.body.crewIds as string[];

  // Retrieve the crew's information using the CrewService
  const result = await CrewService.assign(productId, crewIds);

  // Send a success response with the retrieved crew information
  successResponse(res, {
    message: 'Assign crew successfully.',
    data: result,
  }, HTTPStatusCode.Ok);
});

// Export the Crew Controller with the defined methods
export const CrewController = {
  create,
  getAll,
  getSingle,
  updateSingle,
  assignCrew
};
