import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/handelAsyncReq';
import { sendSuccess } from '../../utils/successResponse';
import { CrewServices } from './crews.services';
import { HTTPStatusCode } from '../../utils/httpCode';

export const CrewController = {
  getAll: asyncHandler(async (req: Request, res: Response) => {
    const { page = 1, limit = 10, search } = req.query;
    const result = await CrewServices.getAll(Number(page), Number(limit), search as string);
    sendSuccess(res, { message: 'Crew list retrieved', data: result.data, meta: result.meta });
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const result = await CrewServices.getById(req.params['id']);
    sendSuccess(res, { message: 'Crew retrieved', data: result });
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    const result = await CrewServices.create(req.body, (req as any).user);
    sendSuccess(res, { statusCode: HTTPStatusCode.Created, message: 'Crew created', data: result });
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const result = await CrewServices.update(req.params['id'], req.body);
    sendSuccess(res, { message: 'Crew updated', data: result });
  }),

  remove: asyncHandler(async (req: Request, res: Response) => {
    await CrewServices.remove(req.params['id']);
    sendSuccess(res, { message: 'Crew deleted', data: null });
  }),
};
