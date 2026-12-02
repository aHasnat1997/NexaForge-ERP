import prisma from '../../db';

export const DashboardServices = {
  async getStats() {
    const [
      totalProjects,
      ongoingProjects,
      completedProjects,
      totalEmployees,
      totalAdmins,
      totalProjectManagers,
      totalEngineers,
      totalClients,
      totalProducts,
      pendingPayments,
      approvedPayments,
      pendingRequisitions,
      pendingApplications,
    ] = await Promise.all([
      prisma.projects.count(),
      prisma.projects.count({ where: { status: 'ON_GOING' } }),
      prisma.projects.count({ where: { status: 'Completed' } }),
      prisma.admins.count() + prisma.engineers.count() + prisma.projectManagers.count(),
      prisma.admins.count(),
      prisma.projectManagers.count(),
      prisma.engineers.count(),
      prisma.clients.count(),
      prisma.products.count(),
      prisma.payments.count({ where: { status: 'PENDING' } }),
      prisma.payments.count({ where: { status: 'APPROVED' } }),
      prisma.requisitions.count({ where: { status: 'PENDING' } }),
      prisma.applications.count({ where: { status: 'PENDING' } }),
    ]);

    return {
      projects: { total: totalProjects, ongoing: ongoingProjects, completed: completedProjects },
      employees: {
        total: totalEmployees,
        admins: totalAdmins,
        projectManagers: totalProjectManagers,
        engineers: totalEngineers,
      },
      clients: totalClients,
      products: totalProducts,
      payments: { pending: pendingPayments, approved: approvedPayments },
      requisitions: { pending: pendingRequisitions },
      applications: { pending: pendingApplications },
    };
  },

  async getRecentActivities() {
    const [recentPayments, recentRequisitions, recentApplications, recentProjects] =
      await Promise.all([
        prisma.payments.findMany({
          take: 5,
          orderBy: { createdAt: 'desc' },
          select: { id: true, title: true, amount: true, status: true, createdAt: true },
        }),
        prisma.requisitions.findMany({
          take: 5,
          orderBy: { createdAt: 'desc' },
          select: { id: true, title: true, amount: true, status: true, createdAt: true },
        }),
        prisma.applications.findMany({
          take: 5,
          orderBy: { createdAt: 'desc' },
          select: {
            id: true,
            subject: true,
            applicationType: true,
            status: true,
            createdAt: true,
          },
        }),
        prisma.projects.findMany({
          take: 5,
          orderBy: { createdAt: 'desc' },
          select: { id: true, projectName: true, status: true, createdAt: true },
        }),
      ]);

    return { recentPayments, recentRequisitions, recentApplications, recentProjects };
  },
};
