import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/handelAsyncReq';
import { sendSuccess } from '../../utils/successResponse';
import { MediaServices } from './medias.services';
import { HTTPStatusCode } from '../../utils/httpCode';

export const MediaController = {
  getAll: asyncHandler(async (req: Request, res: Response) => {
    const { page = 1, limit = 10, search } = req.query;
    const result = await MediaServices.getAll(Number(page), Number(limit), search as string);
    sendSuccess(res, { message: 'Media list retrieved', data: result.data, meta: result.meta });
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const result = await MediaServices.getById(req.params['id']);
    sendSuccess(res, { message: 'Media retrieved', data: result });
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    const result = await MediaServices.create(req.body, (req as any).user);
    sendSuccess(res, { statusCode: HTTPStatusCode.Created, message: 'Media created', data: result });
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const result = await MediaServices.update(req.params['id'], req.body);
    sendSuccess(res, { message: 'Media updated', data: result });
  }),

  remove: asyncHandler(async (req: Request, res: Response) => {
    await MediaServices.remove(req.params['id']);
    sendSuccess(res, { message: 'Media deleted', data: null });
  }),
};
