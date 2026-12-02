import prisma from '../../db';

async function admin(userId: string) {
  const now = new Date();
  const currentMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0);

  const adminRecord = await prisma.admins.findUnique({
    where: { userId },
    select: { id: true },
  });

  const [
    totalEmployees,
    totalApplications,
    lastMonthApplications,
    currentMonthApplications,
    totalRequisitions,
    lastMonthRequisitions,
    currentMonthRequisitions,
    totalProducts,
    lastMonthProducts,
    currentMonthProducts,
    ongoingClients,
    activeProjects,
    adminSchedule,
  ] = await prisma.$transaction([
    prisma.users.aggregate({
      where: {
        role: { in: ['SUPER_ADMIN', 'ADMIN', 'PROJECT_MANAGER', 'ENGINEER'] },
        isDeleted: false,
      },
      _count: { _all: true },
    }),

    prisma.applications.aggregate({
      _count: { _all: true },
    }),

    prisma.applications.aggregate({
      _count: { _all: true },
      where: { createdAt: { gte: lastMonthStart, lte: lastMonthEnd } },
    }),

    prisma.applications.aggregate({
      _count: { _all: true },
      where: { createdAt: { gte: currentMonthStart } },
    }),

    prisma.requisitions.aggregate({
      _count: { _all: true },
    }),

    prisma.requisitions.aggregate({
      _count: { _all: true },
      where: { createdAt: { gte: lastMonthStart, lte: lastMonthEnd } },
    }),

    prisma.requisitions.aggregate({
      _count: { _all: true },
      where: { createdAt: { gte: currentMonthStart } },
    }),

    prisma.products.aggregate({
      _count: { _all: true },
    }),

    prisma.products.aggregate({
      _count: { _all: true },
      where: { createdAt: { gte: lastMonthStart, lte: lastMonthEnd } },
    }),

    prisma.products.aggregate({
      _count: { _all: true },
      where: { createdAt: { gte: currentMonthStart } },
    }),

    prisma.clients.findMany({
      orderBy: { createdAt: 'desc' },
      take: 5,
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            profileImage: true,
          },
        },
        projects: {
          select: {
            id: true,
            projectName: true,
            status: true,
          },
          take: 1,
          orderBy: { createdAt: 'desc' },
        },
      },
    }),

    prisma.projects.findMany({
      where: {
        status: { in: ['In_Process', 'ON_GOING'] },
      },
      orderBy: { createdAt: 'desc' },
      take: 6,
      include: {
        projectManager: {
          select: {
            id: true,
            user: {
              select: {
                firstName: true,
                lastName: true,
                email: true,
              },
            },
          },
        },
        client: {
          select: {
            id: true,
            user: {
              select: {
                firstName: true,
                lastName: true,
              },
            },
          },
        },
        _count: {
          select: {
            products: true,
            engineers: true,
          },
        },
      },
    }),

    prisma.adminSchedule.findMany({
      where: adminRecord ? { adminId: adminRecord.id } : undefined,
      orderBy: { startDate: 'asc' },
      take: 8,
    }),
  ]);

  return {
    totalEmployees: totalEmployees._count._all,
    totalApplications: totalApplications._count._all,
    applicationChange: currentMonthApplications._count._all - lastMonthApplications._count._all,
    totalRequisitions: totalRequisitions._count._all,
    requisitionChange: currentMonthRequisitions._count._all - lastMonthRequisitions._count._all,
    totalProducts: totalProducts._count._all,
    productChange: currentMonthProducts._count._all - lastMonthProducts._count._all,
    ongoingClients,
    activeProjects,
    adminSchedule,
  };
}

async function projectManager(userId: string) {
  const pmRecord = await prisma.users.findUniqueOrThrow({
    where: { id: userId },
    select: {
      projectManagers: {
        select: { id: true },
      },
    },
  });

  const pmId = pmRecord.projectManagers?.id;

  const [
    totalRequisitions,
    totalProducts,
    totalPayments,
    totalApplications,
    lastTwoPayments,
    lastTwoApplications,
    lastThreeProjects,
    lastNineProjectGalleryItems,
  ] = await prisma.$transaction([
    prisma.requisitions.aggregate({
      where: { requestEmployeeId: userId },
      _count: { _all: true },
    }),

    prisma.products.aggregate({
      _count: { _all: true },
    }),

    prisma.payments.aggregate({
      where: { requestEmployeeId: userId },
      _count: { _all: true },
    }),

    prisma.applications.aggregate({
      where: { applicationEmployeeId: userId },
      _count: { _all: true },
    }),

    prisma.payments.findMany({
      where: { requestEmployeeId: userId },
      orderBy: { createdAt: 'desc' },
      take: 4,
      include: { project: { select: { projectName: true } } },
    }),

    prisma.applications.findMany({
      where: { applicationEmployeeId: userId },
      orderBy: { createdAt: 'desc' },
      take: 4,
    }),

    prisma.projects.findMany({
      where: pmId ? { projectManagerId: pmId } : undefined,
      orderBy: { createdAt: 'desc' },
      take: 5,
      include: {
        client: {
          select: { user: { select: { firstName: true, lastName: true } } },
        },
        _count: { select: { products: true, engineers: true } },
      },
    }),

    prisma.projectGallery.findMany({
      where: { uploaderId: userId },
      orderBy: { createdAt: 'desc' },
      take: 9,
      include: { project: { select: { projectName: true } } },
    }),
  ]);

  return {
    totalRequisitions: totalRequisitions._count._all,
    totalProducts: totalProducts._count._all,
    totalPayments: totalPayments._count._all,
    totalApplications: totalApplications._count._all,
    lastTwoPayments,
    lastTwoApplications,
    lastThreeProjects,
    lastNineProjectGalleryItems,
  };
}

async function engineer(userId: string) {
  const engRecord = await prisma.users.findUniqueOrThrow({
    where: { id: userId },
    select: {
      engineers: {
        select: { id: true },
      },
    },
  });

  const engineerId = engRecord.engineers?.id;

  const [
    totalRequisitions,
    totalProducts,
    totalPayments,
    totalApplications,
    lastTwoPayments,
    lastTwoApplications,
    lastThreeProjects,
    lastNineProjectGalleryItems,
  ] = await prisma.$transaction([
    prisma.requisitions.aggregate({
      where: { requestEmployeeId: userId },
      _count: { _all: true },
    }),

    prisma.products.aggregate({
      _count: { _all: true },
    }),

    prisma.payments.aggregate({
      where: { requestEmployeeId: userId },
      _count: { _all: true },
    }),

    prisma.applications.aggregate({
      where: { applicationEmployeeId: userId },
      _count: { _all: true },
    }),

    prisma.payments.findMany({
      where: { requestEmployeeId: userId },
      orderBy: { createdAt: 'desc' },
      take: 4,
      include: { project: { select: { projectName: true } } },
    }),

    prisma.applications.findMany({
      where: { applicationEmployeeId: userId },
      orderBy: { createdAt: 'desc' },
      take: 4,
    }),

    prisma.projects.findMany({
      where: engineerId
        ? { engineers: { some: { engineerId } } }
        : undefined,
      orderBy: { createdAt: 'desc' },
      take: 5,
      include: {
        projectManager: {
          select: { user: { select: { firstName: true, lastName: true } } },
        },
        _count: { select: { products: true, engineers: true } },
      },
    }),

    prisma.projectGallery.findMany({
      where: { uploaderId: userId },
      orderBy: { createdAt: 'desc' },
      take: 9,
      include: { project: { select: { projectName: true } } },
    }),
  ]);

  return {
    totalRequisitions: totalRequisitions._count._all,
    totalProducts: totalProducts._count._all,
    totalPayments: totalPayments._count._all,
    totalApplications: totalApplications._count._all,
    lastTwoPayments,
    lastTwoApplications,
    lastThreeProjects,
    lastNineProjectGalleryItems,
  };
}

export const DashboardService = {
  admin,
  projectManager,
  engineer,
};
