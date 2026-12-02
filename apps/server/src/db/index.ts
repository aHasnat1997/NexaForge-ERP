// Re-export shared Prisma instance and models from @nexaforge/db package
import { prisma } from '@nexaforge/db';

export * from '@nexaforge/db';
export { prisma };
export default prisma;
