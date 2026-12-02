import { idParam, paginationParameters, standardResponses } from '../components';

export const dashboardPaths = {
  '/dashboard/admin': {
    get: {
      tags: ['Dashboard'],
      summary: 'Get Executive Admin KPI dashboard',
      description:
        'Roles: `SUPER_ADMIN`, `ADMIN`. Returns total employees, applications, requisitions, equipment counts, monthly deltas, ongoing clients, active projects, and admin schedule.',
      responses: standardResponses,
    },
  },
  '/dashboard/project-manager': {
    get: {
      tags: ['Dashboard'],
      summary: 'Get Project Manager dashboard',
      description: 'Roles: `PROJECT_MANAGER`. Returns assigned projects, recent payments, applications, requisitions, and gallery uploads.',
      responses: standardResponses,
    },
  },
  '/dashboard/engineer': {
    get: {
      tags: ['Dashboard'],
      summary: 'Get Engineer dashboard',
      description: 'Roles: `ENGINEER`. Returns assigned projects, recent payments, applications, requisitions, and gallery uploads.',
      responses: standardResponses,
    },
  },
};

export const employeeAndClientPaths = {
  '/admin/employee/all': {
    get: {
      tags: ['Employees & Admins'],
      summary: 'List all employees across Admin, PM & Engineer roles',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`. Supports `searchTerm`, `role`, `page`, `limit`, `sort`.',
      parameters: [
        ...paginationParameters,
        {
          name: 'role',
          in: 'query',
          description: 'Filter by user role',
          schema: { type: 'string', enum: ['SUPER_ADMIN', 'ADMIN', 'PROJECT_MANAGER', 'ENGINEER'] },
        },
      ],
      responses: standardResponses,
    },
  },
  '/admin/employee/{id}': {
    get: {
      tags: ['Employees & Admins'],
      summary: 'Get single employee full profile by User ID',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      parameters: [idParam('id', 'User ObjectId')],
      responses: standardResponses,
    },
  },
  '/admin/all': {
    get: {
      tags: ['Employees & Admins'],
      summary: 'List all Admin records',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      parameters: paginationParameters,
      responses: standardResponses,
    },
  },
  '/admin/{id}': {
    get: {
      tags: ['Employees & Admins'],
      summary: 'Get single Admin by ID',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      parameters: [idParam()],
      responses: standardResponses,
    },
  },
  '/admin/{userId}/update': {
    patch: {
      tags: ['Employees & Admins'],
      summary: 'Update Admin profile details',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      parameters: [idParam('userId', 'User ObjectId')],
      requestBody: {
        content: { 'application/json': { schema: { type: 'object' } } },
      },
      responses: standardResponses,
    },
  },
  '/admin/schedule': {
    post: {
      tags: ['Employees & Admins'],
      summary: 'Create an Admin schedule entry',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['title', 'note', 'startDate', 'endDate'],
              properties: {
                title: { type: 'string', example: 'Client Milestone Review' },
                note: { type: 'string', example: 'Review Phase 2 piling sign-off' },
                startDate: { type: 'string', format: 'date-time' },
                endDate: { type: 'string', format: 'date-time' },
              },
            },
          },
        },
      },
      responses: standardResponses,
    },
  },
  '/project-manager/all': {
    get: {
      tags: ['Employees & Admins'],
      summary: 'List all Project Managers',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      parameters: paginationParameters,
      responses: standardResponses,
    },
  },
  '/project-manager/{id}': {
    get: {
      tags: ['Employees & Admins'],
      summary: 'Get single Project Manager by ID',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      parameters: [idParam()],
      responses: standardResponses,
    },
  },
  '/project-manager/{userId}/update': {
    patch: {
      tags: ['Employees & Admins'],
      summary: 'Update Project Manager profile',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      parameters: [idParam('userId', 'User ObjectId')],
      requestBody: { content: { 'application/json': { schema: { type: 'object' } } } },
      responses: standardResponses,
    },
  },
  '/engineer/all': {
    get: {
      tags: ['Employees & Admins'],
      summary: 'List all Engineers',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      parameters: paginationParameters,
      responses: standardResponses,
    },
  },
  '/engineer/{id}': {
    get: {
      tags: ['Employees & Admins'],
      summary: 'Get single Engineer by ID',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      parameters: [idParam()],
      responses: standardResponses,
    },
  },
  '/engineer/{userId}/update': {
    patch: {
      tags: ['Employees & Admins'],
      summary: 'Update Engineer profile',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      parameters: [idParam('userId', 'User ObjectId')],
      requestBody: { content: { 'application/json': { schema: { type: 'object' } } } },
      responses: standardResponses,
    },
  },
  '/client/all': {
    get: {
      tags: ['Clients'],
      summary: 'List all Enterprise Clients',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      parameters: paginationParameters,
      responses: standardResponses,
    },
  },
  '/client/{id}': {
    get: {
      tags: ['Clients'],
      summary: 'Get single Client details with projects & equipment',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      parameters: [idParam()],
      responses: standardResponses,
    },
  },
  '/client/{userId}/update': {
    patch: {
      tags: ['Clients'],
      summary: 'Update Client details & documents',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      parameters: [idParam('userId', 'User ObjectId')],
      requestBody: { content: { 'application/json': { schema: { type: 'object' } } } },
      responses: standardResponses,
    },
  },
};
