import { JwtPayload } from 'jsonwebtoken';
import { TTokenPayload } from './token.type';

declare global {
  namespace Express {
    interface Request {
      user: (TTokenPayload & { profile?: Record<string, any> }) | (JwtPayload & Record<string, any>) | any;
    }
  }
}

export {};
