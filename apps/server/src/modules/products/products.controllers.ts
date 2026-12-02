import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/handelAsyncReq';
import { sendSuccess } from '../../utils/successResponse';
import { ProductServices } from './products.services';
import { HTTPStatusCode } from '../../utils/httpCode';

export const ProductController = {
  getAll: asyncHandler(async (req: Request, res: Response) => {
    const { page = 1, limit = 10, search } = req.query;
    const result = await ProductServices.getAll(Number(page), Number(limit), search as string);
    sendSuccess(res, { message: 'Product list retrieved', data: result.data, meta: result.meta });
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const result = await ProductServices.getById(req.params['id']);
    sendSuccess(res, { message: 'Product retrieved', data: result });
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    const result = await ProductServices.create(req.body, (req as any).user);
    sendSuccess(res, { statusCode: HTTPStatusCode.Created, message: 'Product created', data: result });
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const result = await ProductServices.update(req.params['id'], req.body);
    sendSuccess(res, { message: 'Product updated', data: result });
  }),

  remove: asyncHandler(async (req: Request, res: Response) => {
    await ProductServices.remove(req.params['id']);
    sendSuccess(res, { message: 'Product deleted', data: null });
  }),
};
