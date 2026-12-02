import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/handelAsyncReq';
import { sendSuccess } from '../../utils/successResponse';
import { RequisitionServices } from './requisitions.services';
import { HTTPStatusCode } from '../../utils/httpCode';

export const RequisitionController = {
  getAll: asyncHandler(async (req: Request, res: Response) => {
    const { page = 1, limit = 10, search } = req.query;
    const result = await RequisitionServices.getAll(Number(page), Number(limit), search as string);
    sendSuccess(res, { message: 'Requisition list retrieved', data: result.data, meta: result.meta });
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const result = await RequisitionServices.getById(req.params['id']);
    sendSuccess(res, { message: 'Requisition retrieved', data: result });
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    const result = await RequisitionServices.create(req.body, (req as any).user);
    sendSuccess(res, { statusCode: HTTPStatusCode.Created, message: 'Requisition created', data: result });
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const result = await RequisitionServices.update(req.params['id'], req.body);
    sendSuccess(res, { message: 'Requisition updated', data: result });
  }),

  remove: asyncHandler(async (req: Request, res: Response) => {
    await RequisitionServices.remove(req.params['id']);
    sendSuccess(res, { message: 'Requisition deleted', data: null });
  }),
};
