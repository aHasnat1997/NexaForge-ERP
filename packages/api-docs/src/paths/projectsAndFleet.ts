import { idParam, paginationParameters, standardResponses } from '../components';

export const projectPaths = {
  '/project/create': {
    post: {
      tags: ['Projects & Galleries'],
      summary: 'Create a new construction or marine project',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/ProjectCreateRequest' },
          },
        },
      },
      responses: standardResponses,
    },
  },
  '/project/all': {
    get: {
      tags: ['Projects & Galleries'],
      summary: 'List all projects with pagination, search & status filter',
      parameters: [
        ...paginationParameters,
        {
          name: 'status',
          in: 'query',
          schema: { type: 'string', enum: ['Completed', 'In_Process', 'ON_GOING'] },
        },
      ],
      responses: standardResponses,
    },
  },
  '/project/all/employee': {
    get: {
      tags: ['Projects & Galleries'],
      summary: 'List projects assigned to the logged-in PM or Engineer',
      description: 'Roles: `PROJECT_MANAGER`, `ENGINEER`.',
      parameters: paginationParameters,
      responses: standardResponses,
    },
  },
  '/project/{id}': {
    get: {
      tags: ['Projects & Galleries'],
      summary: 'Get full project details including engineers, equipment & gallery',
      parameters: [idParam()],
      responses: standardResponses,
    },
  },
  '/project/{id}/update': {
    patch: {
      tags: ['Projects & Galleries'],
      summary: 'Update project metadata or status',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`, `PROJECT_MANAGER`.',
      parameters: [idParam()],
      requestBody: { content: { 'application/json': { schema: { type: 'object' } } } },
      responses: standardResponses,
    },
  },
  '/project/{id}/add-engineer': {
    post: {
      tags: ['Projects & Galleries'],
      summary: 'Assign an engineer to a project',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      parameters: [idParam()],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['engineerId'],
              properties: { engineerId: { type: 'string' } },
            },
          },
        },
      },
      responses: standardResponses,
    },
  },
  '/project/{id}/remove-engineer': {
    post: {
      tags: ['Projects & Galleries'],
      summary: 'Unassign an engineer from a project',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      parameters: [idParam()],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['engineerId'],
              properties: { engineerId: { type: 'string' } },
            },
          },
        },
      },
      responses: standardResponses,
    },
  },
  '/project/{id}/add-product': {
    post: {
      tags: ['Projects & Galleries'],
      summary: 'Assign heavy equipment to a project',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      parameters: [idParam()],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['productId'],
              properties: { productId: { type: 'string' } },
            },
          },
        },
      },
      responses: standardResponses,
    },
  },
  '/project/{id}/remove-product': {
    post: {
      tags: ['Projects & Galleries'],
      summary: 'Unassign heavy equipment from a project',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      parameters: [idParam()],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['productId'],
              properties: { productId: { type: 'string' } },
            },
          },
        },
      },
      responses: standardResponses,
    },
  },
  '/project-gallery/create': {
    post: {
      tags: ['Projects & Galleries'],
      summary: 'Upload a project site progress gallery post',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`, `PROJECT_MANAGER`, `ENGINEER`.',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['projectId', 'title', 'images'],
              properties: {
                projectId: { type: 'string' },
                title: { type: 'string', example: 'Pier 5 Structural Piling Inspection' },
                images: { type: 'array', items: { type: 'object' } },
              },
            },
          },
        },
      },
      responses: standardResponses,
    },
  },
  '/project-gallery/all': {
    get: {
      tags: ['Projects & Galleries'],
      summary: 'List all project gallery entries',
      parameters: paginationParameters,
      responses: standardResponses,
    },
  },
  '/project-gallery/{id}': {
    get: {
      tags: ['Projects & Galleries'],
      summary: 'Get single gallery post with comments',
      parameters: [idParam()],
      responses: standardResponses,
    },
    delete: {
      tags: ['Projects & Galleries'],
      summary: 'Delete a project gallery post',
      parameters: [idParam()],
      responses: standardResponses,
    },
  },
  '/project-gallery/{id}/add-comment': {
    post: {
      tags: ['Projects & Galleries'],
      summary: 'Add a comment to a project gallery post',
      parameters: [idParam()],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['comment'],
              properties: { comment: { type: 'string', example: 'Verified concrete curing telemetry.' } },
            },
          },
        },
      },
      responses: standardResponses,
    },
  },
};

export const equipmentPaths = {
  '/product/create': {
    post: {
      tags: ['Equipment & Fleet'],
      summary: 'Register new heavy equipment or marine vessel',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/ProductCreateRequest' },
          },
        },
      },
      responses: standardResponses,
    },
  },
  '/product/all': {
    get: {
      tags: ['Equipment & Fleet'],
      summary: 'List all heavy equipment & vessels',
      parameters: [
        ...paginationParameters,
        {
          name: 'status',
          in: 'query',
          schema: { type: 'string', enum: ['WORKING', 'RUNNING', 'STAND_BY', 'BREAK_DOWN'] },
        },
        {
          name: 'category',
          in: 'query',
          schema: { type: 'string', enum: ['CIVIL', 'MARIN', 'ENGINEERING'] },
        },
      ],
      responses: standardResponses,
    },
  },
  '/product/{id}': {
    get: {
      tags: ['Equipment & Fleet'],
      summary: 'Get equipment specifications, assigned crews & projects',
      parameters: [idParam()],
      responses: standardResponses,
    },
  },
  '/product/{id}/update': {
    patch: {
      tags: ['Equipment & Fleet'],
      summary: 'Update equipment details or operational status',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      parameters: [idParam()],
      requestBody: { content: { 'application/json': { schema: { type: 'object' } } } },
      responses: standardResponses,
    },
  },
  '/crew/create': {
    post: {
      tags: ['Equipment Crews'],
      summary: 'Create an equipment operator / crew member',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['fullName', 'phone', 'nid'],
              properties: {
                fullName: { type: 'string', example: 'David Miller' },
                phone: { type: 'string', example: '+1-206-555-0399' },
                nid: { type: 'string', example: 'US-OP-991042' },
              },
            },
          },
        },
      },
      responses: standardResponses,
    },
  },
  '/crew/all': {
    get: {
      tags: ['Equipment Crews'],
      summary: 'List all equipment crews',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      parameters: paginationParameters,
      responses: standardResponses,
    },
  },
  '/crew/{id}': {
    get: {
      tags: ['Equipment Crews'],
      summary: 'Get single crew member details',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      parameters: [idParam()],
      responses: standardResponses,
    },
  },
  '/crew/{id}/update': {
    patch: {
      tags: ['Equipment Crews'],
      summary: 'Update crew member profile',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      parameters: [idParam()],
      requestBody: { content: { 'application/json': { schema: { type: 'object' } } } },
      responses: standardResponses,
    },
  },
  '/crew/assign/product': {
    patch: {
      tags: ['Equipment Crews'],
      summary: 'Assign a crew member to an equipment unit',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['crewId', 'productId'],
              properties: {
                crewId: { type: 'string' },
                productId: { type: 'string' },
              },
            },
          },
        },
      },
      responses: standardResponses,
    },
  },
  '/request-products/create': {
    post: {
      tags: ['Equipment Requests'],
      summary: 'Submit an equipment mobilization request for a project',
      description: 'Roles: `PROJECT_MANAGER`, `ENGINEER`.',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['productId', 'projectId', 'description', 'startDate', 'endDate'],
              properties: {
                productId: { type: 'string' },
                projectId: { type: 'string' },
                description: { type: 'string' },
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
  '/request-products/all': {
    get: {
      tags: ['Equipment Requests'],
      summary: 'List all equipment requests (Admin view)',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      parameters: paginationParameters,
      responses: standardResponses,
    },
  },
  '/request-products/all/my': {
    get: {
      tags: ['Equipment Requests'],
      summary: 'List my submitted equipment requests',
      description: 'Roles: `PROJECT_MANAGER`, `ENGINEER`.',
      parameters: paginationParameters,
      responses: standardResponses,
    },
  },
  '/request-products/{id}': {
    get: {
      tags: ['Equipment Requests'],
      summary: 'Get single equipment request details',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      parameters: [idParam()],
      responses: standardResponses,
    },
  },
  '/request-products/{id}/update/status': {
    patch: {
      tags: ['Equipment Requests'],
      summary: 'Approve or reject an equipment request',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      parameters: [idParam()],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/ApprovalStatusRequest' },
          },
        },
      },
      responses: standardResponses,
    },
  },
};
