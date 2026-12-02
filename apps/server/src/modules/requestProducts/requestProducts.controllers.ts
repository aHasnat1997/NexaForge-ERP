import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/handelAsyncReq';
import { sendSuccess } from '../../utils/successResponse';
import { RequestProductsServices } from './requestProducts.services';
import { HTTPStatusCode } from '../../utils/httpCode';

export const RequestProductsController = {
  getAll: asyncHandler(async (req: Request, res: Response) => {
    const { page = 1, limit = 10, search } = req.query;
    const result = await RequestProductsServices.getAll(Number(page), Number(limit), search as string);
    sendSuccess(res, { message: 'RequestProducts list retrieved', data: result.data, meta: result.meta });
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const result = await RequestProductsServices.getById(req.params['id']);
    sendSuccess(res, { message: 'RequestProducts retrieved', data: result });
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    const result = await RequestProductsServices.create(req.body, (req as any).user);
    sendSuccess(res, { statusCode: HTTPStatusCode.Created, message: 'RequestProducts created', data: result });
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const result = await RequestProductsServices.update(req.params['id'], req.body);
    sendSuccess(res, { message: 'RequestProducts updated', data: result });
  }),

  remove: asyncHandler(async (req: Request, res: Response) => {
    await RequestProductsServices.remove(req.params['id']);
    sendSuccess(res, { message: 'RequestProducts deleted', data: null });
  }),
};
