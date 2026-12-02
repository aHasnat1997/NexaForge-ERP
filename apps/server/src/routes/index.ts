import { Router } from 'express';
import { UserRoutes } from '../modules/users/users.routes';
import { AdminRoutes } from '../modules/admins/admins.routes';
import { ProjectManagerRoutes } from '../modules/projectManagers/projectManagers.routes';
import { EngineerRoutes } from '../modules/engineers/engineers.routes';
import { ClientRoutes } from '../modules/clients/clients.routes';
import { ProductRoutes } from '../modules/products/products.routes';
import { CrewRoutes } from '../modules/crews/crews.routes';
import { ProjectRoutes } from '../modules/projects/projects.routes';
import { ProjectGalleryRoutes } from '../modules/projectGalleries/projectGalleries.routes';
import { PaymentRoutes } from '../modules/payments/payments.routes';
import { RequisitionRoutes } from '../modules/requisitions/requisitions.routes';
import { ApplicationRoutes } from '../modules/applications/applications.routes';
import { MediaRoutes } from '../modules/medias/medias.routes';
import { DashboardRoutes } from '../modules/dashboard/dashboard.routes';
import { RequestProductsRoutes } from '../modules/requestProducts/requestProducts.routes';

const healthRouter = Router();
healthRouter.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'OK',
    service: 'NexaForge ERP API',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

export const AllRoutes: Router = Router();

type TModulesRouters = {
  path: string;
  router: Router;
};

const moduleRoutes: TModulesRouters[] = [
  { path: '/', router: healthRouter },
  { path: '/dashboard', router: DashboardRoutes },
  { path: '/user', router: UserRoutes },
  { path: '/admin', router: AdminRoutes },
  { path: '/project-manager', router: ProjectManagerRoutes },
  { path: '/engineer', router: EngineerRoutes },
  { path: '/client', router: ClientRoutes },
  { path: '/project', router: ProjectRoutes },
  { path: '/project-gallery', router: ProjectGalleryRoutes },
  { path: '/product', router: ProductRoutes },
  { path: '/crew', router: CrewRoutes },
  { path: '/payment', router: PaymentRoutes },
  { path: '/requisition', router: RequisitionRoutes },
  { path: '/application', router: ApplicationRoutes },
  { path: '/medias', router: MediaRoutes },
  { path: '/request-products', router: RequestProductsRoutes },
];

moduleRoutes.forEach((r) => AllRoutes.use(r.path, r.router));
