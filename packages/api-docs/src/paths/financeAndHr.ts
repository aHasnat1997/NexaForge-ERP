import { idParam, paginationParameters, standardResponses } from '../components';

export const financeAndHrPaths = {
  '/payment/create': {
    post: {
      tags: ['Payments'],
      summary: 'Submit a project payment request',
      description: 'Roles: `PROJECT_MANAGER`, `ENGINEER`.',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['projectId', 'title', 'description', 'amount'],
              properties: {
                projectId: { type: 'string' },
                title: { type: 'string', example: 'Concrete Batch #18 Invoice' },
                description: { type: 'string' },
                amount: { type: 'number', example: 42500 },
                documents: { type: 'array', items: { type: 'object' } },
              },
            },
          },
        },
      },
      responses: standardResponses,
    },
  },
  '/payment/all': {
    get: {
      tags: ['Payments'],
      summary: 'List all payment requests (Admin view)',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      parameters: paginationParameters,
      responses: standardResponses,
    },
  },
  '/payment/all/my': {
    get: {
      tags: ['Payments'],
      summary: 'List my submitted payment requests',
      description: 'Roles: `PROJECT_MANAGER`, `ENGINEER`.',
      parameters: paginationParameters,
      responses: standardResponses,
    },
  },
  '/payment/{id}': {
    get: {
      tags: ['Payments'],
      summary: 'Get single payment request details',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      parameters: [idParam()],
      responses: standardResponses,
    },
  },
  '/payment/{id}/update/status': {
    patch: {
      tags: ['Payments'],
      summary: 'Approve or reject a payment request',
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
  '/requisition/create': {
    post: {
      tags: ['Requisitions'],
      summary: 'Submit a material / supply requisition',
      description: 'Roles: `PROJECT_MANAGER`, `ENGINEER`.',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['projectId', 'title', 'description', 'amount'],
              properties: {
                projectId: { type: 'string' },
                title: { type: 'string', example: 'Marine Grade Steel Rebar (20T)' },
                description: { type: 'string' },
                amount: { type: 'number', example: 28000 },
                documents: { type: 'array', items: { type: 'object' } },
              },
            },
          },
        },
      },
      responses: standardResponses,
    },
  },
  '/requisition/all': {
    get: {
      tags: ['Requisitions'],
      summary: 'List all requisitions (Admin view)',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      parameters: paginationParameters,
      responses: standardResponses,
    },
  },
  '/requisition/all/my': {
    get: {
      tags: ['Requisitions'],
      summary: 'List my submitted requisitions',
      description: 'Roles: `PROJECT_MANAGER`, `ENGINEER`.',
      parameters: paginationParameters,
      responses: standardResponses,
    },
  },
  '/requisition/{id}': {
    get: {
      tags: ['Requisitions'],
      summary: 'Get single requisition details',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      parameters: [idParam()],
      responses: standardResponses,
    },
  },
  '/requisition/{id}/update/status': {
    patch: {
      tags: ['Requisitions'],
      summary: 'Approve or reject a requisition',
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
  '/application/create': {
    post: {
      tags: ['HR Applications'],
      summary: 'Submit an HR application (Leave, Advance, Reimbursement, etc.)',
      description: 'Roles: `PROJECT_MANAGER`, `ENGINEER`.',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['subject', 'description', 'applicationType', 'startDate', 'endDate'],
              properties: {
                subject: { type: 'string', example: 'Annual Leave Request' },
                description: { type: 'string' },
                applicationType: {
                  type: 'string',
                  enum: [
                    'LEAVE_APPLICATION',
                    'RESIGNATION_APPLICATION',
                    'TRANSFER_APPLICATION',
                    'SALARY_ADVANCE',
                    'LOAN_APPLICATION',
                    'COMPLAINT_APPLICATION',
                    'GRIEVANCE_APPLICATION',
                    'EXPENSE_REIMBURSEMENT_APPLICATION',
                  ],
                },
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
  '/application/all': {
    get: {
      tags: ['HR Applications'],
      summary: 'List all HR applications (Admin view)',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      parameters: paginationParameters,
      responses: standardResponses,
    },
  },
  '/application/all/my': {
    get: {
      tags: ['HR Applications'],
      summary: 'List my submitted HR applications',
      description: 'Roles: `PROJECT_MANAGER`, `ENGINEER`.',
      parameters: paginationParameters,
      responses: standardResponses,
    },
  },
  '/application/{id}': {
    get: {
      tags: ['HR Applications'],
      summary: 'Get single HR application details',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      parameters: [idParam()],
      responses: standardResponses,
    },
  },
  '/application/{id}/update/status': {
    patch: {
      tags: ['HR Applications'],
      summary: 'Approve or reject an HR application',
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
  '/medias/create': {
    post: {
      tags: ['Media & Announcements'],
      summary: 'Publish a company media post or HSE announcement',
      description: 'Roles: `SUPER_ADMIN`, `ADMIN`.',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['title', 'description', 'keyword'],
              properties: {
                title: { type: 'string', example: 'Q4 Site Safety Standards' },
                description: { type: 'string' },
                keyword: { type: 'string', example: 'safety,hse' },
                image: { type: 'object' },
              },
            },
          },
        },
      },
      responses: standardResponses,
    },
  },
  '/medias/all': {
    get: {
      tags: ['Media & Announcements'],
      summary: 'List all media posts & announcements',
      parameters: paginationParameters,
      responses: standardResponses,
    },
  },
  '/medias/{id}': {
    get: {
      tags: ['Media & Announcements'],
      summary: 'Get single media post with comments',
      parameters: [idParam()],
      responses: standardResponses,
    },
    patch: {
      tags: ['Media & Announcements'],
      summary: 'Edit a media post',
      parameters: [idParam()],
      requestBody: { content: { 'application/json': { schema: { type: 'object' } } } },
      responses: standardResponses,
    },
    delete: {
      tags: ['Media & Announcements'],
      summary: 'Delete a media post',
      parameters: [idParam()],
      responses: standardResponses,
    },
  },
  '/medias/{id}/comment': {
    post: {
      tags: ['Media & Announcements'],
      summary: 'Add a comment to a media post',
      parameters: [idParam()],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['comment'],
              properties: { comment: { type: 'string' } },
            },
          },
        },
      },
      responses: standardResponses,
    },
    delete: {
      tags: ['Media & Announcements'],
      summary: 'Delete a comment by comment ID',
      parameters: [idParam('id', 'Comment ObjectId')],
      responses: standardResponses,
    },
  },
};
