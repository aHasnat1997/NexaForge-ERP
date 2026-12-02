import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/handelAsyncReq';
import { sendSuccess } from '../../utils/successResponse';
import { DashboardServices } from './dashboard.services';

export const DashboardController = {
  getStats: asyncHandler(async (_req: Request, res: Response) => {
    const stats = await DashboardServices.getStats();
    sendSuccess(res, { message: 'Dashboard statistics retrieved', data: stats });
  }),

  getRecentActivities: asyncHandler(async (_req: Request, res: Response) => {
    const activities = await DashboardServices.getRecentActivities();
    sendSuccess(res, { message: 'Recent activities retrieved', data: activities });
  }),
};
