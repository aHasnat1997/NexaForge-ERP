import prisma from '../../db';
import { PrismaQueryBuilder } from '../../builder/PrismaQueryBuilder';
import { NotFoundError } from '../../error/AppError';

export const AdminServices = {
  async getAll(page: number, limit: number, search?: string) {
    const qb = new PrismaQueryBuilder()
      .paginate(page, limit)
      .sort('createdAt', 'desc');

    const query = qb.build();
    // TODO: implement full query with model-specific filters
    const [data, total] = await Promise.all([
      (prisma as any)['admins'].findMany(query),
      (prisma as any)['admins'].count({ where: query.where }),
    ]);

    return { data, meta: { page, limit, total } };
  },

  async getById(id: string) {
    const item = await (prisma as any)['admins'].findUnique({ where: { id } });
    if (!item) throw new NotFoundError('Admin');
    return item;
  },

  async create(data: Record<string, unknown>, user: any) {
    return (prisma as any)['admins'].create({ data: { ...data, createdBy: user?.id } });
  },

  async update(id: string, data: Record<string, unknown>) {
    const existing = await (prisma as any)['admins'].findUnique({ where: { id } });
    if (!existing) throw new NotFoundError('Admin');
    return (prisma as any)['admins'].update({ where: { id }, data });
  },

  async remove(id: string) {
    const existing = await (prisma as any)['admins'].findUnique({ where: { id } });
    if (!existing) throw new NotFoundError('Admin');
    return (prisma as any)['admins'].delete({ where: { id } });
  },
};
