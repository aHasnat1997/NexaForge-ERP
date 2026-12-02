import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/handelAsyncReq';
import { sendSuccess } from '../../utils/successResponse';
import { ApplicationServices } from './applications.services';
import { HTTPStatusCode } from '../../utils/httpCode';

export const ApplicationController = {
  getAll: asyncHandler(async (req: Request, res: Response) => {
    const { page = 1, limit = 10, search } = req.query;
    const result = await ApplicationServices.getAll(Number(page), Number(limit), search as string);
    sendSuccess(res, { message: 'Application list retrieved', data: result.data, meta: result.meta });
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const result = await ApplicationServices.getById(req.params['id']);
    sendSuccess(res, { message: 'Application retrieved', data: result });
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    const result = await ApplicationServices.create(req.body, (req as any).user);
    sendSuccess(res, { statusCode: HTTPStatusCode.Created, message: 'Application created', data: result });
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const result = await ApplicationServices.update(req.params['id'], req.body);
    sendSuccess(res, { message: 'Application updated', data: result });
  }),

  remove: asyncHandler(async (req: Request, res: Response) => {
    await ApplicationServices.remove(req.params['id']);
    sendSuccess(res, { message: 'Application deleted', data: null });
  }),
};
