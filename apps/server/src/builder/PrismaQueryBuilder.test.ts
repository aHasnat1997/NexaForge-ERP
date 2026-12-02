import { describe, it, expect } from 'bun:test';
import PrismaQueryBuilder from './PrismaQueryBuilder';

describe('PrismaQueryBuilder (Bun Test)', () => {
  const createMockDelegate = (records: any[] = [], total = 0) => {
    let capturedArgs: any = null;
    return {
      getArgs: () => capturedArgs,
      delegate: {
        findMany: ((args: any) => {
          capturedArgs = args;
          return Promise.resolve(records);
        }) as any,
        count: (() => Promise.resolve(total)) as any,
      },
    };
  };

  it('should apply search across normal and nested relation fields', async () => {
    const mock = createMockDelegate([], 0);
    const qb = new PrismaQueryBuilder(mock.delegate, { searchTerm: 'Harbor' });
    await qb.search(['projectName', 'client.city']).findMany();

    expect(mock.getArgs().where).toEqual({
      OR: [
        { projectName: { contains: 'Harbor', mode: 'insensitive' } },
        { client: { city: { contains: 'Harbor', mode: 'insensitive' } } },
      ],
    });
  });

  it('should apply enum exact filters and string contains filters', async () => {
    const mock = createMockDelegate([], 0);
    const qb = new PrismaQueryBuilder(mock.delegate, {
      status: 'ON_GOING',
      city: 'Seattle',
      page: '2',
      limit: '10',
    });
    await qb.filter(['status']).paginate().findMany();

    expect(mock.getArgs().where).toEqual({
      status: { equals: 'ON_GOING' },
      city: { contains: 'Seattle', mode: 'insensitive' },
    });
    expect(mock.getArgs().skip).toBe(10);
    expect(mock.getArgs().take).toBe(10);
  });

  it('should calculate pagination metadata accurately', async () => {
    const mock = createMockDelegate([], 25);
    const qb = new PrismaQueryBuilder(mock.delegate, { page: '2', limit: '10' });
    const meta = await qb.metaData();

    expect(meta).toEqual({
      page: 2,
      limit: 10,
      total: 25,
      totalPage: 3,
    });
  });
});
