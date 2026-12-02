import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/handelAsyncReq';
import { sendSuccess } from '../../utils/successResponse';
import { AdminServices } from './admins.services';
import { HTTPStatusCode } from '../../utils/httpCode';

export const AdminController = {
  getAll: asyncHandler(async (req: Request, res: Response) => {
    const { page = 1, limit = 10, search } = req.query;
    const result = await AdminServices.getAll(Number(page), Number(limit), search as string);
    sendSuccess(res, { message: 'Admin list retrieved', data: result.data, meta: result.meta });
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const result = await AdminServices.getById(req.params['id']);
    sendSuccess(res, { message: 'Admin retrieved', data: result });
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    const result = await AdminServices.create(req.body, (req as any).user);
    sendSuccess(res, { statusCode: HTTPStatusCode.Created, message: 'Admin created', data: result });
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const result = await AdminServices.update(req.params['id'], req.body);
    sendSuccess(res, { message: 'Admin updated', data: result });
  }),

  remove: asyncHandler(async (req: Request, res: Response) => {
    await AdminServices.remove(req.params['id']);
    sendSuccess(res, { message: 'Admin deleted', data: null });
  }),
};
