import swaggerJsdoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'NexaForge ERP API',
      version: '1.0.0',
      description:
        'Full-stack ERP REST API for construction & engineering project management. ' +
        'Features role-based access control, project tracking, equipment management, ' +
        'employee management, payment processing, and more.',
      contact: { name: 'A.Hasnat', email: 'dev@nexaforge.com' },
    },
    servers: [
      { url: 'http://localhost:5000/nexaforge/api/v1', description: 'Development' },
    ],
    components: {
      securitySchemes: {
        bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
      },
    },
    security: [{ bearerAuth: [] }],
  },
  apis: ['./src/modules/**/*.routes.ts'],
};

export const swaggerSpec = swaggerJsdoc(options);
