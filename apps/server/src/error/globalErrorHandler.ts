import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { AppError } from './AppError';
import { logger } from '../utils/logger';

export const globalErrorHandler = (
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction
) => {
  logger.error(`${req.method} ${req.url} — ${err.message}`, { stack: err.stack });

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      error: { message: err.message },
    });
  }

  if (err instanceof ZodError) {
    return res.status(422).json({
      success: false,
      message: 'Validation error',
      errors: err.issues.map((e) => ({ field: e.path.join('.'), message: e.message })),
      error: { message: err.issues[0]?.message || 'Validation error' },
    });
  }

  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired authentication token',
      error: { message: err.message },
    });
  }

  const prismaCode = (err as any).code;
  if (prismaCode === 'P2002') {
    return res.status(409).json({
      success: false,
      message: 'A record with this unique value already exists',
      error: { message: err.message },
    });
  }
  if (prismaCode === 'P2025') {
    return res.status(404).json({
      success: false,
      message: 'Requested record was not found',
      error: { message: err.message },
    });
  }

  return res.status(400).json({
    success: false,
    message: err.message || 'An error occurred while processing the request',
    error: { message: err.message },
  });
};
