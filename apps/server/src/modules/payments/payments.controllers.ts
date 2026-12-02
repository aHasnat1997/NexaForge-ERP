import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/handelAsyncReq';
import { sendSuccess } from '../../utils/successResponse';
import { PaymentServices } from './payments.services';
import { HTTPStatusCode } from '../../utils/httpCode';

export const PaymentController = {
  getAll: asyncHandler(async (req: Request, res: Response) => {
    const { page = 1, limit = 10, search } = req.query;
    const result = await PaymentServices.getAll(Number(page), Number(limit), search as string);
    sendSuccess(res, { message: 'Payment list retrieved', data: result.data, meta: result.meta });
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const result = await PaymentServices.getById(req.params['id']);
    sendSuccess(res, { message: 'Payment retrieved', data: result });
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    const result = await PaymentServices.create(req.body, (req as any).user);
    sendSuccess(res, { statusCode: HTTPStatusCode.Created, message: 'Payment created', data: result });
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const result = await PaymentServices.update(req.params['id'], req.body);
    sendSuccess(res, { message: 'Payment updated', data: result });
  }),

  remove: asyncHandler(async (req: Request, res: Response) => {
    await PaymentServices.remove(req.params['id']);
    sendSuccess(res, { message: 'Payment deleted', data: null });
  }),
};
