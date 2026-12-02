import { NextFunction, Request, RequestHandler, Response } from 'express';
import { Token } from '../utils/token';
import config from '../config';
import { UserRole } from '@prisma/client';
import { TTokenPayload } from '../types/token.type';
import prisma from '../db';
import { ForbiddenError, UnauthorizedError } from '../error/AppError';

/**
 * Role-based authentication & authorization middleware.
 * Supports both raw JWT tokens and standard "Bearer <token>" headers.
 */
export const authGuard =
  (...accessTo: UserRole[]): RequestHandler =>
  async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader) {
        throw new UnauthorizedError('Unauthorized access: missing authorization token.');
      }

      const token = authHeader.startsWith('Bearer ')
        ? authHeader.slice(7).trim()
        : authHeader.trim();

      const userTokenDecode = Token.verify(
        token,
        config.TOKEN.ACCESS_TOKEN_SECRET
      ) as TTokenPayload;

      const isUserExisted = await prisma.users.findFirst({
        where: {
          email: userTokenDecode.email,
          isActive: true,
          isDeleted: false,
        },
        include: {
          admins: true,
          projectManagers: true,
          engineers: true,
          clients: true,
        },
      });

      if (!isUserExisted) {
        throw new UnauthorizedError('User account not found or inactive.');
      }

      if (accessTo.length > 0 && !accessTo.includes(isUserExisted.role)) {
        throw new ForbiddenError('You do not have permission to access this resource.');
      }

      const { admins, projectManagers, engineers, clients, ...rest } = isUserExisted;
      let restData: Record<string, unknown> = {};

      if (admins) {
        restData = { ...admins };
      } else if (projectManagers) {
        restData = { ...projectManagers };
      } else if (engineers) {
        restData = { ...engineers };
      } else if (clients) {
        restData = { ...clients };
      }

      req.user = {
        ...rest,
        profile: {
          ...restData,
        },
      };

      next();
    } catch (error) {
      next(error);
    }
  };
