import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/handelAsyncReq';
import { sendSuccess } from '../../utils/successResponse';
import { UserServices } from './users.services';
import { HTTPStatusCode } from '../../utils/httpCode';

export const UserController = {
  login: asyncHandler(async (req: Request, res: Response) => {
    const { email, password } = req.body;
    const result = await UserServices.login(email, password);

    res.cookie('refreshToken', result.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
    });

    sendSuccess(res, {
      message: 'Login successful',
      data: { accessToken: result.accessToken, user: result.user },
    });
  }),

  refreshToken: asyncHandler(async (req: Request, res: Response) => {
    const token = req.cookies['refreshToken'] || req.body.refreshToken;
    const result = await UserServices.refreshToken(token);

    res.cookie('refreshToken', result.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });

    sendSuccess(res, { message: 'Token refreshed', data: { accessToken: result.accessToken } });
  }),

  getMe: asyncHandler(async (req: Request, res: Response) => {
    const user = await UserServices.getMe((req as any).user.id);
    sendSuccess(res, { message: 'Profile retrieved', data: user });
  }),

  changePassword: asyncHandler(async (req: Request, res: Response) => {
    const { currentPassword, newPassword } = req.body;
    const result = await UserServices.changePassword(
      (req as any).user.id,
      currentPassword,
      newPassword
    );
    sendSuccess(res, { message: result.message, data: null });
  }),

  forgotPassword: asyncHandler(async (req: Request, res: Response) => {
    const result = await UserServices.forgotPassword(req.body.email);
    sendSuccess(res, { message: result.message, data: null });
  }),

  resetPassword: asyncHandler(async (_req: Request, res: Response) => {
    sendSuccess(res, { message: 'Password reset successful', data: null });
  }),

  updateProfile: asyncHandler(async (_req: Request, res: Response) => {
    sendSuccess(res, {
      statusCode: HTTPStatusCode.OK,
      message: 'Profile updated',
      data: null,
    });
  }),
};
