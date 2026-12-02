import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/handelAsyncReq';
import { sendSuccess } from '../../utils/successResponse';
import { ProjectManagerServices } from './projectManagers.services';
import { HTTPStatusCode } from '../../utils/httpCode';

export const ProjectManagerController = {
  getAll: asyncHandler(async (req: Request, res: Response) => {
    const { page = 1, limit = 10, search } = req.query;
    const result = await ProjectManagerServices.getAll(Number(page), Number(limit), search as string);
    sendSuccess(res, { message: 'ProjectManager list retrieved', data: result.data, meta: result.meta });
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const result = await ProjectManagerServices.getById(req.params['id']);
    sendSuccess(res, { message: 'ProjectManager retrieved', data: result });
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    const result = await ProjectManagerServices.create(req.body, (req as any).user);
    sendSuccess(res, { statusCode: HTTPStatusCode.Created, message: 'ProjectManager created', data: result });
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const result = await ProjectManagerServices.update(req.params['id'], req.body);
    sendSuccess(res, { message: 'ProjectManager updated', data: result });
  }),

  remove: asyncHandler(async (req: Request, res: Response) => {
    await ProjectManagerServices.remove(req.params['id']);
    sendSuccess(res, { message: 'ProjectManager deleted', data: null });
  }),
};
