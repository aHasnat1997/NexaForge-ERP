import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import swaggerUi from 'swagger-ui-express';
import { openApiSpec, swaggerUiOptions, NEXAFORGE_ICON_SVG } from '@nexaforge/api-docs';
import { AllRoutes } from './routes';
import { globalErrorHandler } from './error/globalErrorHandler';
import { HTTPStatusCode } from './utils/httpCode';
import { requestLogger } from './middlewares/requestLogger';
import config from './config';

/**
 * NexaServer — Main application class for NexaForge ERP API.
 * Encapsulates middleware, OpenAPI docs, route, and error handler setup.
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
    // Serve NexaForge SVG icon & favicon everywhere on the API origin
    this.app.get(['/brand/icon-logo.svg', '/favicon.ico'], (_req: Request, res: Response) => {
      res.setHeader('Content-Type', 'image/svg+xml');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.status(200).send(NEXAFORGE_ICON_SVG);
    });

    // OpenAPI 3.0.3 JSON specification & branded Swagger UI from @nexaforge/api-docs
    this.app.get('/api-docs.json', (_req: Request, res: Response) => {
      res.status(200).json(openApiSpec);
    });
    this.app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openApiSpec, swaggerUiOptions));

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
        message: 'NexaForge ERP API is running',
        docs: '/api-docs',
        openApiJson: '/api-docs.json',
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
