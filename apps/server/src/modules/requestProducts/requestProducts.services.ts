import prisma from '../../db';
import { PrismaQueryBuilder } from '../../builder/PrismaQueryBuilder';
import { NotFoundError } from '../../error/AppError';

export const RequestProductsServices = {
  async getAll(page: number, limit: number, search?: string) {
    const qb = new PrismaQueryBuilder()
      .paginate(page, limit)
      .sort('createdAt', 'desc');

    const query = qb.build();
    // TODO: implement full query with model-specific filters
    const [data, total] = await Promise.all([
      (prisma as any)['requestProducts'].findMany(query),
      (prisma as any)['requestProducts'].count({ where: query.where }),
    ]);

    return { data, meta: { page, limit, total } };
  },

  async getById(id: string) {
    const item = await (prisma as any)['requestProducts'].findUnique({ where: { id } });
    if (!item) throw new NotFoundError('RequestProducts');
    return item;
  },

  async create(data: Record<string, unknown>, user: any) {
    return (prisma as any)['requestProducts'].create({ data: { ...data, createdBy: user?.id } });
  },

  async update(id: string, data: Record<string, unknown>) {
    const existing = await (prisma as any)['requestProducts'].findUnique({ where: { id } });
    if (!existing) throw new NotFoundError('RequestProducts');
    return (prisma as any)['requestProducts'].update({ where: { id }, data });
  },

  async remove(id: string) {
    const existing = await (prisma as any)['requestProducts'].findUnique({ where: { id } });
    if (!existing) throw new NotFoundError('RequestProducts');
    return (prisma as any)['requestProducts'].delete({ where: { id } });
  },
};
