import { idParam, standardResponses } from '../components';

export const healthPaths = {
  '/health': {
    get: {
      tags: ['Health'],
      summary: 'API Health Check',
      description: 'Returns service status, uptime, and ISO timestamp.',
      security: [],
      responses: {
        '200': {
          description: 'API server is healthy',
          content: {
            'application/json': {
              example: {
                status: 'OK',
                service: 'NexaForge ERP API',
                timestamp: '2026-12-02T06:00:00.000Z',
                uptime: 142.8,
              },
            },
          },
        },
      },
    },
  },
};

export const authPaths = {
  '/user/login': {
    post: {
      tags: ['Auth & Users'],
      summary: 'Authenticate user & issue JWT access token',
      description:
        'Validates email & password, sets an HTTP-only `refreshToken` cookie, and returns a signed JWT access token in `data`. Demo password for all seeded users: `NexaForge@123`.',
      security: [],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/LoginRequest' },
          },
        },
      },
      responses: standardResponses,
    },
  },
  '/user/logout': {
    post: {
      tags: ['Auth & Users'],
      summary: 'Log out current user',
      description: 'Clears the HTTP-only `refreshToken` cookie.',
      security: [],
      responses: standardResponses,
    },
  },
  '/user/profile/me': {
    get: {
      tags: ['Auth & Users'],
      summary: 'Get authenticated user profile & role-specific details',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`, `PROJECT_MANAGER`, `ENGINEER`, `CLIENT`.',
      responses: standardResponses,
    },
  },
  '/user/registration/admin': {
    post: {
      tags: ['Auth & Users'],
      summary: 'Register a new Admin employee',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/EmployeeRegistrationRequest' },
          },
        },
      },
      responses: standardResponses,
    },
  },
  '/user/registration/project-manager': {
    post: {
      tags: ['Auth & Users'],
      summary: 'Register a new Project Manager',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/EmployeeRegistrationRequest' },
          },
        },
      },
      responses: standardResponses,
    },
  },
  '/user/registration/engineer': {
    post: {
      tags: ['Auth & Users'],
      summary: 'Register a new Engineer',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/EmployeeRegistrationRequest' },
          },
        },
      },
      responses: standardResponses,
    },
  },
  '/user/registration/client': {
    post: {
      tags: ['Auth & Users'],
      summary: 'Register a new Enterprise Client',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/ClientRegistrationRequest' },
          },
        },
      },
      responses: standardResponses,
    },
  },
  '/user/password/reset': {
    post: {
      tags: ['Auth & Users'],
      summary: 'Change password for authenticated user',
      description: 'Roles: Any authenticated user.',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['oldPassword', 'newPassword'],
              properties: {
                oldPassword: { type: 'string', minLength: 8, example: 'NexaForge@123' },
                newPassword: { type: 'string', minLength: 8, example: 'NewSecurePass@2026' },
              },
            },
          },
        },
      },
      responses: standardResponses,
    },
  },
  '/user/password/forget': {
    post: {
      tags: ['Auth & Users'],
      summary: 'Request password reset email (captured in Mailpit locally)',
      security: [],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['email'],
              properties: {
                email: { type: 'string', format: 'email', example: 'pm@nexaforge.io' },
              },
            },
          },
        },
      },
      responses: standardResponses,
    },
  },
  '/user/password/set-new': {
    post: {
      tags: ['Auth & Users'],
      summary: 'Complete password reset using emailed token',
      security: [],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['token', 'newPassword'],
              properties: {
                token: { type: 'string' },
                newPassword: { type: 'string', minLength: 8 },
              },
            },
          },
        },
      },
      responses: standardResponses,
    },
  },
  '/user/{userId}/update/active/status': {
    patch: {
      tags: ['Auth & Users'],
      summary: 'Activate or deactivate a user account',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      parameters: [idParam('userId', 'User ObjectId')],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['isActive'],
              properties: { isActive: { type: 'boolean', example: true } },
            },
          },
        },
      },
      responses: standardResponses,
    },
  },
  '/user/{userId}/soft-delete': {
    delete: {
      tags: ['Auth & Users'],
      summary: 'Soft-delete or restore a user account',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      parameters: [idParam('userId', 'User ObjectId')],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['isDeleted'],
              properties: { isDeleted: { type: 'boolean', example: true } },
            },
          },
        },
      },
      responses: standardResponses,
    },
  },
};
