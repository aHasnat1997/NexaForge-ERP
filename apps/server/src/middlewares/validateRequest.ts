import { NextFunction, Request, RequestHandler, Response } from "express";
import { ZodTypeAny } from "zod";

/**
 * Middleware function to validate incoming request body against a Zod schema.
 *
 * @param {ZodTypeAny} schema - The Zod schema object to validate against.
 * @returns {RequestHandler} - Express middleware function.
 */
const validateRequest = (schema: ZodTypeAny): RequestHandler =>
  /**
   * Express middleware function to validate incoming request body.
   *
   * @param req - Express request object
   * @param res - Express response object
   * @param next - Express next function
   */
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await schema.parseAsync(req.body);
      return next();
    } catch (err) {
      next(err);
    }
  };

export default validateRequest;
