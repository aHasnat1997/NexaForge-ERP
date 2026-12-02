import { components } from './components';
import { healthPaths, authPaths } from './paths/auth';
import { dashboardPaths, employeeAndClientPaths } from './paths/employees';
import { projectPaths, equipmentPaths } from './paths/projectsAndFleet';
import { financeAndHrPaths } from './paths/financeAndHr';

export {
  NEXAFORGE_ICON_SVG,
  NEXAFORGE_LOGO_LIGHT_SVG,
  NEXAFORGE_FAVICON_DATA_URI,
  NEXAFORGE_LOGO_DATA_URI,
  SWAGGER_CUSTOM_CSS,
  swaggerUiOptions,
} from './branding';

export const openApiSpec = {
  openapi: '3.0.3',
  info: {
    title: 'NexaForge ERP API',
    version: '1.0.0',
    description:
      'Complete RESTful API for **NexaForge ERP** — Enterprise Construction, Marine Fleet & Resource Management Platform.\n\n' +
      '### Quick Start (Demo Credentials)\n' +
      '1. Call `POST /user/login` with **`superadmin@nexaforge.io`** / **`NexaForge@123`**.\n' +
      '2. Copy the JWT string from `data`.\n' +
      '3. Click **Authorize** above and paste the token to test any protected endpoint.',
    contact: {
      name: 'NexaForge Engineering',
      email: 'engineering@nexaforge.io',
    },
    license: {
      name: 'MIT',
    },
  },
  servers: [
    {
      url: 'http://localhost:5000/nexaforge/api/v1',
      description: 'Local & Docker Development Server',
    },
  ],
  tags: [
    { name: 'Health', description: 'Service availability and runtime telemetry' },
    { name: 'Auth & Users', description: 'JWT login, user onboarding, password management & RBAC status' },
    { name: 'Dashboard', description: 'Role-scoped KPI summaries and executive schedules' },
    { name: 'Employees & Admins', description: 'Workforce directory for Admins, Project Managers & Engineers' },
    { name: 'Clients', description: 'Enterprise client accounts & associated projects' },
    { name: 'Projects & Galleries', description: 'Project lifecycle, assignments & site progress galleries' },
    { name: 'Equipment & Fleet', description: 'Heavy construction machinery & marine vessel registry' },
    { name: 'Equipment Crews', description: 'Certified equipment operators & assignments' },
    { name: 'Equipment Requests', description: 'Mobilization request & approval workflow' },
    { name: 'Payments', description: 'Project payment claims & finance approvals' },
    { name: 'Requisitions', description: 'Material & supply requisition approvals' },
    { name: 'HR Applications', description: 'Leave, salary advance, transfer & reimbursement workflows' },
    { name: 'Media & Announcements', description: 'Company news, HSE guidelines & team comments' },
  ],
  security: [{ bearerAuth: [] }],
  components,
  paths: {
    ...healthPaths,
    ...authPaths,
    ...dashboardPaths,
    ...employeeAndClientPaths,
    ...projectPaths,
    ...equipmentPaths,
    ...financeAndHrPaths,
  },
};

export default openApiSpec;
