import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import swaggerUi from 'swagger-ui-express';
import { AllRoutes } from './routes';
import { globalErrorHandler } from './error/globalErrorHandler';
import { HTTPStatusCode } from './utils/httpCode';
import { requestLogger } from './middlewares/requestLogger';
import config from './config';
import { swaggerSpec } from './config/swagger';

/**
 * NexaServer — Main application class for NexaForge ERP API.
 * Encapsulates middleware, route, and error handler setup.
 */
export class NexaServer {
  private app: Express;

  constructor() {
    this.app = express();
  }

  load() {
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
    this.app.use(
      cors({
        origin: config.CLIENT_URLS,
        credentials: true,
      })
    );
    this.app.use(cookieParser());
    this.app.use(requestLogger);
  }

  initiate() {
    // Swagger API Docs
    this.app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

    // All API routes
    this.app.use('/nexaforge/api/v1', AllRoutes);

    // Health check
    this.app.get('/health', (_req: Request, res: Response) => {
      res.status(200).json({
        status: 'OK',
        service: 'NexaForge ERP API',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        environment: process.env.NODE_ENV,
      });
    });

    // Home
    this.app.get('/', (_req: Request, res: Response) => {
      res.status(200).json({
        message: '🚀 NexaForge ERP API is running',
        docs: '/api-docs',
        health: '/health',
      });
    });

    // Global error handler
    this.app.use(globalErrorHandler);

    // 404 handler
    this.app.use((req: Request, res: Response) => {
      res.status(HTTPStatusCode.NotFound).json({
        success: false,
        message: 'Route not found',
        error: {
          path: req.originalUrl,
          message: 'The requested route does not exist',
        },
      });
    });
  }

  launch(port: string | number) {
    this.app.listen(port, () => {
      console.info(`🚀 NexaForge Server running on port: ${port}`);
      console.info(`📖 API Docs: http://localhost:${port}/api-docs`);
    });
  }
}
