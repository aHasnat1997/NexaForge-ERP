export const paginationParameters = [
  {
    name: 'page',
    in: 'query',
    description: 'Page number (1-indexed)',
    schema: { type: 'integer', default: 1, minimum: 1 },
  },
  {
    name: 'limit',
    in: 'query',
    description: 'Records per page',
    schema: { type: 'integer', default: 10, minimum: 1, maximum: 100 },
  },
  {
    name: 'searchTerm',
    in: 'query',
    description: 'Case-insensitive full-text search across key fields',
    schema: { type: 'string' },
  },
  {
    name: 'sort',
    in: 'query',
    description: 'Sort field and direction (e.g. `createdAt desc`)',
    schema: { type: 'string', example: 'createdAt desc' },
  },
];

export const idParam = (name = 'id', description = 'MongoDB ObjectId') => ({
  name,
  in: 'path',
  required: true,
  description,
  schema: { type: 'string', example: '674f1c2a9b4d3e0012ab3456' },
});

export const standardResponses = {
  '200': {
    description: 'Operation completed successfully',
    content: {
      'application/json': {
        schema: { $ref: '#/components/schemas/ApiSuccessResponse' },
      },
    },
  },
  '400': {
    description: 'Bad Request / Validation Failure',
    content: {
      'application/json': {
        schema: { $ref: '#/components/schemas/ApiErrorResponse' },
      },
    },
  },
  '401': {
    description: 'Unauthorized — Missing or invalid JWT token',
    content: {
      'application/json': {
        schema: { $ref: '#/components/schemas/ApiErrorResponse' },
      },
    },
  },
  '403': {
    description: 'Forbidden — Insufficient role permissions',
    content: {
      'application/json': {
        schema: { $ref: '#/components/schemas/ApiErrorResponse' },
      },
    },
  },
};

export const components = {
  securitySchemes: {
    bearerAuth: {
      type: 'http',
      scheme: 'bearer',
      bearerFormat: 'JWT',
      description:
        'Paste the JWT returned by `POST /user/login`. Supports both `Bearer <token>` and raw `<token>` headers.',
    },
  },
  schemas: {
    ApiSuccessResponse: {
      type: 'object',
      properties: {
        success: { type: 'boolean', example: true },
        statusCode: { type: 'integer', example: 200 },
        message: { type: 'string', example: 'Data retrieved successfully.' },
        mete: {
          type: 'object',
          nullable: true,
          properties: {
            page: { type: 'integer', example: 1 },
            limit: { type: 'integer', example: 10 },
            total: { type: 'integer', example: 25 },
            totalPage: { type: 'integer', example: 3 },
          },
        },
        data: { description: 'Response payload (object, array, string token, or null)' },
      },
    },
    ApiErrorResponse: {
      type: 'object',
      properties: {
        success: { type: 'boolean', example: false },
        message: { type: 'string', example: 'Validation error' },
        error: {
          type: 'object',
          properties: {
            message: { type: 'string' },
          },
        },
      },
    },
    LoginRequest: {
      type: 'object',
      required: ['email', 'password'],
      properties: {
        email: { type: 'string', format: 'email', example: 'superadmin@nexaforge.io' },
        password: { type: 'string', minLength: 8, example: 'NexaForge@123' },
      },
    },
    EmployeeRegistrationRequest: {
      type: 'object',
      required: [
        'firstName',
        'lastName',
        'email',
        'mobile',
        'userName',
        'dob',
        'maritalStatus',
        'gender',
        'employeeType',
        'department',
        'designation',
        'officeLocation',
        'nationality',
        'street',
        'city',
        'state',
        'zip',
      ],
      properties: {
        firstName: { type: 'string', example: 'Alex' },
        lastName: { type: 'string', example: 'Morgan' },
        email: { type: 'string', format: 'email', example: 'alex.morgan@nexaforge.io' },
        mobile: { type: 'string', example: '+1-206-555-0188' },
        userName: { type: 'string', example: 'alex.morgan' },
        dob: { type: 'string', format: 'date-time', example: '1991-05-15T00:00:00.000Z' },
        maritalStatus: { type: 'string', enum: ['MARRIED', 'SINGLE'] },
        gender: { type: 'string', enum: ['MALE', 'FEMALE', 'OTHER'] },
        employeeType: {
          type: 'string',
          enum: [
            'FULL_TIME',
            'PART_TIME',
            'INTERN',
            'CONTRACTUAL',
            'FREELANCER',
            'TRAINEE',
            'CASUAL',
            'INDEPENDENT',
            'TEMPORARY',
            'PERMANENT',
          ],
        },
        department: {
          type: 'string',
          enum: ['ADMIN', 'CIVIL', 'MARIN', 'ENGINEERING', 'SHIPBUILDING_AND_DOCKYARD', 'SHIPPING'],
        },
        designation: { type: 'string', example: 'CIVIL_ENGINEER' },
        officeLocation: { type: 'string', example: 'Seattle Waterfront HQ' },
        nationality: { type: 'string', example: 'American' },
        street: { type: 'string', example: '500 Harbor Ave' },
        city: { type: 'string', example: 'Seattle' },
        state: { type: 'string', example: 'WA' },
        zip: { type: 'integer', example: 98101 },
      },
    },
    ClientRegistrationRequest: {
      type: 'object',
      required: ['firstName', 'lastName', 'email', 'mobile', 'street', 'city', 'state', 'zip'],
      properties: {
        firstName: { type: 'string', example: 'Victoria' },
        lastName: { type: 'string', example: 'Grant' },
        email: { type: 'string', format: 'email', example: 'v.grant@oceanicport.com' },
        mobile: { type: 'string', example: '+1-206-555-0299' },
        street: { type: 'string', example: '1800 Waterfront Way' },
        city: { type: 'string', example: 'Tacoma' },
        state: { type: 'string', example: 'WA' },
        zip: { type: 'integer', example: 98402 },
      },
    },
    ProjectCreateRequest: {
      type: 'object',
      required: [
        'projectName',
        'department',
        'clientId',
        'projectManagerId',
        'startDate',
        'estimatedEndDate',
        'projectType',
        'productType',
        'street',
        'city',
        'state',
        'zip',
      ],
      properties: {
        projectName: { type: 'string', example: 'North Bay Wharf Expansion' },
        department: {
          type: 'string',
          enum: ['ADMIN', 'CIVIL', 'MARIN', 'ENGINEERING', 'SHIPBUILDING_AND_DOCKYARD', 'SHIPPING'],
        },
        clientId: { type: 'string' },
        projectManagerId: { type: 'string' },
        startDate: { type: 'string', format: 'date-time' },
        estimatedEndDate: { type: 'string', format: 'date-time' },
        projectType: { type: 'string', enum: ['CIVIL', 'MARIN', 'ENGINEERING'] },
        productType: { type: 'string', enum: ['CIVIL', 'MARIN', 'ENGINEERING'] },
        street: { type: 'string', example: 'Pier 12 Access Road' },
        city: { type: 'string', example: 'Seattle' },
        state: { type: 'string', example: 'WA' },
        zip: { type: 'integer', example: 98106 },
      },
    },
    ProductCreateRequest: {
      type: 'object',
      required: [
        'equipmentId',
        'registrationNumber',
        'equipmentName',
        'category',
        'status',
        'ownerName',
        'ownerAddress',
        'ownerNumber',
        'charteredBy',
        'charteredPersonPhone',
        'charteredPersonAddress',
        'brandName',
        'model',
        'dimensions',
        'manufacturingYear',
      ],
      properties: {
        equipmentId: { type: 'string', example: 'NF-EQ-1099' },
        registrationNumber: { type: 'string', example: 'WA-EXC-9012' },
        equipmentName: { type: 'string', example: 'CAT 352 Hydraulic Excavator' },
        category: { type: 'string', enum: ['CIVIL', 'MARIN', 'ENGINEERING'] },
        status: { type: 'string', enum: ['WORKING', 'RUNNING', 'STAND_BY', 'BREAK_DOWN'] },
        ownerName: { type: 'string', example: 'NexaForge Fleet Holdings LLC' },
        ownerAddress: { type: 'string', example: '1420 Harborview Blvd, Seattle, WA' },
        ownerNumber: { type: 'string', example: '+1-206-555-0190' },
        charteredBy: { type: 'string', example: 'Pacific Port Authority' },
        charteredPersonPhone: { type: 'string', example: '+1-206-555-0201' },
        charteredPersonAddress: { type: 'string', example: '2711 Alaskan Way, Seattle, WA' },
        brandName: { type: 'string', example: 'Caterpillar' },
        model: { type: 'string', example: '352 Next Gen' },
        dimensions: { type: 'string', example: '12.1m x 3.5m x 3.8m (52 Ton)' },
        manufacturingYear: { type: 'string', example: '2024' },
      },
    },
    ApprovalStatusRequest: {
      type: 'object',
      required: ['status'],
      properties: {
        status: { type: 'string', enum: ['PENDING', 'APPROVED', 'REJECTED'] },
        declineReason: { type: 'string', example: 'Missing signed vendor purchase order.' },
      },
    },
  },
};
