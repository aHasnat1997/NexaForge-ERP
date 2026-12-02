import bcrypt from 'bcrypt';
import prisma from '../../db';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../../utils/token';
import { NotFoundError, UnauthorizedError } from '../../error/AppError';
import { logger } from '../../utils/logger';

export const UserServices = {
  async login(email: string, password: string) {
    const user = await prisma.users.findUnique({ where: { email } });

    if (!user || !user.isActive) {
      throw new UnauthorizedError('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedError('Invalid credentials');
    }

    const payload = { id: user.id, email: user.email, role: user.role };
    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    logger.info(`User logged in: ${email}`);

    return {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        profileImage: user.profileImage,
      },
    };
  },

  async refreshToken(token: string) {
    const decoded = verifyRefreshToken(token);
    const user = await prisma.users.findUnique({ where: { id: decoded['id'] } });

    if (!user || !user.isActive) {
      throw new UnauthorizedError('Invalid refresh token');
    }

    const payload = { id: user.id, email: user.email, role: user.role };
    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    return { accessToken, refreshToken };
  },

  async getMe(userId: string) {
    const user = await prisma.users.findUnique({
      where: { id: userId },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        role: true,
        profileImage: true,
        isActive: true,
        createdAt: true,
      },
    });

    if (!user) throw new NotFoundError('User');
    return user;
  },

  async changePassword(userId: string, currentPassword: string, newPassword: string) {
    const user = await prisma.users.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundError('User');

    const isValid = await bcrypt.compare(currentPassword, user.password);
    if (!isValid) throw new UnauthorizedError('Current password is incorrect');

    const hashed = await bcrypt.hash(newPassword, 12);
    await prisma.users.update({ where: { id: userId }, data: { password: hashed } });

    logger.info(`Password changed for user: ${user.email}`);
    return { message: 'Password updated successfully' };
  },

  async forgotPassword(email: string) {
    const user = await prisma.users.findUnique({ where: { email } });
    if (!user) {
      // Don't reveal if email exists
      return { message: 'If this email is registered, you will receive a password reset link' };
    }
    // TODO: Generate reset token and send email
    logger.info(`Password reset requested for: ${email}`);
    return { message: 'If this email is registered, you will receive a password reset link' };
  },
};
