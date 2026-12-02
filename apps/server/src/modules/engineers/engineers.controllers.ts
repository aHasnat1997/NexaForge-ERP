import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/handelAsyncReq';
import { sendSuccess } from '../../utils/successResponse';
import { EngineerServices } from './engineers.services';
import { HTTPStatusCode } from '../../utils/httpCode';

export const EngineerController = {
  getAll: asyncHandler(async (req: Request, res: Response) => {
    const { page = 1, limit = 10, search } = req.query;
    const result = await EngineerServices.getAll(Number(page), Number(limit), search as string);
    sendSuccess(res, { message: 'Engineer list retrieved', data: result.data, meta: result.meta });
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const result = await EngineerServices.getById(req.params['id']);
    sendSuccess(res, { message: 'Engineer retrieved', data: result });
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    const result = await EngineerServices.create(req.body, (req as any).user);
    sendSuccess(res, { statusCode: HTTPStatusCode.Created, message: 'Engineer created', data: result });
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const result = await EngineerServices.update(req.params['id'], req.body);
    sendSuccess(res, { message: 'Engineer updated', data: result });
  }),

  remove: asyncHandler(async (req: Request, res: Response) => {
    await EngineerServices.remove(req.params['id']);
    sendSuccess(res, { message: 'Engineer deleted', data: null });
  }),
};
