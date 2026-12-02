import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '../utils/token';
import { UnauthorizedError, ForbiddenError } from '../error/AppError';

export const authGuard =
  (...roles: string[]) =>
  (req: Request, _res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next(new UnauthorizedError('Authentication token required'));
    }

    const token = authHeader.split(' ')[1];

    try {
      const decoded = verifyAccessToken(token);
      (req as any).user = decoded;

      if (roles.length > 0 && !roles.includes(decoded.role)) {
        return next(new ForbiddenError('You do not have permission to access this resource'));
      }

      next();
    } catch {
      next(new UnauthorizedError('Invalid or expired token'));
    }
  };
