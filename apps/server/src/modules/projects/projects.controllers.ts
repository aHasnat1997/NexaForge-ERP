import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/handelAsyncReq';
import { sendSuccess } from '../../utils/successResponse';
import { ProjectServices } from './projects.services';
import { HTTPStatusCode } from '../../utils/httpCode';

export const ProjectController = {
  getAll: asyncHandler(async (req: Request, res: Response) => {
    const { page = 1, limit = 10, search } = req.query;
    const result = await ProjectServices.getAll(Number(page), Number(limit), search as string);
    sendSuccess(res, { message: 'Project list retrieved', data: result.data, meta: result.meta });
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const result = await ProjectServices.getById(req.params['id']);
    sendSuccess(res, { message: 'Project retrieved', data: result });
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    const result = await ProjectServices.create(req.body, (req as any).user);
    sendSuccess(res, { statusCode: HTTPStatusCode.Created, message: 'Project created', data: result });
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const result = await ProjectServices.update(req.params['id'], req.body);
    sendSuccess(res, { message: 'Project updated', data: result });
  }),

  remove: asyncHandler(async (req: Request, res: Response) => {
    await ProjectServices.remove(req.params['id']);
    sendSuccess(res, { message: 'Project deleted', data: null });
  }),
};
