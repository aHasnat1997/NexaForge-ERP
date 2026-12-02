import { Request, Response } from "express";
import handelAsyncReq from "../../utils/handelAsyncReq";
import { MediaService } from "./medias.services";
import successResponse from "../../utils/successResponse";
import { HTTPStatusCode } from "../../utils/httpCode";

/**
 * Handles the request to create media information.
 * @param req - Express request object
 * @param res - Express response object
 */
const create = handelAsyncReq(async (req: Request, res: Response) => {
  // Retrieve the media information using the MediaService
  const result = await MediaService.create(req.user.id, req.body);

  // Send a success response with the retrieved media information
  successResponse(res, {
    message: 'Media created successfully.',
    data: result,
  }, HTTPStatusCode.Created);
});

/**
 * Handles the request to retrieve all media information.
 * @param req - Express request object
 * @param res - Express response object
 */
const getAll = handelAsyncReq(async (req: Request, res: Response) => {
  // Retrieve the media information using the MediaService
  const result = await MediaService.allInfo(req.query);

  // Send a success response with the retrieved media information
  successResponse(res, {
    message: 'All media found successfully.',
    mete: result.meta,
    data: result.result,
  }, HTTPStatusCode.Created);
});

/**
 * Handles the request to retrieve all media information.
 * @param req - Express request object
 * @param res - Express response object
 */
const getSingle = handelAsyncReq(async (req: Request, res: Response) => {
  // Retrieve the media information using the MediaService
  const result = await MediaService.singleInfo(req.params.id);

  // Send a success response with the retrieved media information
  successResponse(res, {
    message: 'Media info found successfully.',
    data: result,
  }, HTTPStatusCode.Ok);
});

/**
 * Handles the request to update media information.
 * @param req - Express request object
 * @param res - Express response object
 */
const editOne = handelAsyncReq(async (req: Request, res: Response) => {
  // Update the media information using the MediaService
  const result = await MediaService.edit(req.user.id, req.params.id, req.body);

  // Send a success response with the retrieved media information
  successResponse(res, {
    message: 'Edit media info found successfully.',
    data: result,
  }, HTTPStatusCode.Ok);
});

/**
 * Handles the request to add media comment information.
 * @param req - Express request object
 * @param res - Express response object
 */
const comment = handelAsyncReq(async (req: Request, res: Response) => {
  // Add comment using the MediaService
  const result = await MediaService.addComment(req.user.id, req.params.id, req.body);

  // Send a success response with the retrieved media information
  successResponse(res, {
    message: 'Media comment add successful.',
    data: result,
  }, HTTPStatusCode.Ok);
});

/**
 * Handles the request to delete media comment information.
 * @param req - Express request object
 * @param res - Express response object
 */
const deleteComment = handelAsyncReq(async (req: Request, res: Response) => {
  // Delete comment using the MediaService
  const result = await MediaService.deleteComment(req.user.id, req.params.id);

  // Send a success response with the retrieved media comment information
  successResponse(res, {
    message: 'Media comment delete successful.',
    data: result,
  }, HTTPStatusCode.Ok);
});

/**
 * Handles the request to delete media information.
 * @param req - Express request object
 * @param res - Express response object
 */
const deleteOne = handelAsyncReq(async (req: Request, res: Response) => {
  // Delete media using the MediaService
  const result = await MediaService.deleteSingle(req.user.id, req.params.id);

  // Send a success response with the retrieved media information
  successResponse(res, {
    message: 'Media delete successful.',
    data: result,
  }, HTTPStatusCode.Ok);
});

export const MediaController = {
  create,
  getAll,
  getSingle,
  editOne,
  comment,
  deleteComment,
  deleteOne
};
