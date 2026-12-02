import { Response } from 'express';
import { HTTPStatusCode } from './httpCode';

interface TSuccessResponse<T> {
  statusCode?: number;
  success?: boolean;
  message: string;
  data: T;
  meta?: { page: number; limit: number; total: number };
}

export const sendSuccess = <T>(res: Response, options: TSuccessResponse<T>) => {
  res.status(options.statusCode || HTTPStatusCode.OK).json({
    success: options.success ?? true,
    message: options.message,
    data: options.data,
    ...(options.meta && { meta: options.meta }),
  });
};
