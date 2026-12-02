import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/handelAsyncReq';
import { sendSuccess } from '../../utils/successResponse';
import { ClientServices } from './clients.services';
import { HTTPStatusCode } from '../../utils/httpCode';

export const ClientController = {
  getAll: asyncHandler(async (req: Request, res: Response) => {
    const { page = 1, limit = 10, search } = req.query;
    const result = await ClientServices.getAll(Number(page), Number(limit), search as string);
    sendSuccess(res, { message: 'Client list retrieved', data: result.data, meta: result.meta });
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const result = await ClientServices.getById(req.params['id']);
    sendSuccess(res, { message: 'Client retrieved', data: result });
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    const result = await ClientServices.create(req.body, (req as any).user);
    sendSuccess(res, { statusCode: HTTPStatusCode.Created, message: 'Client created', data: result });
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const result = await ClientServices.update(req.params['id'], req.body);
    sendSuccess(res, { message: 'Client updated', data: result });
  }),

  remove: asyncHandler(async (req: Request, res: Response) => {
    await ClientServices.remove(req.params['id']);
    sendSuccess(res, { message: 'Client deleted', data: null });
  }),
};
