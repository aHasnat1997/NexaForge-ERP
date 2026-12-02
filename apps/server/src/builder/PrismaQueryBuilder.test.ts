import { describe, it, expect } from 'bun:test';
import { PrismaQueryBuilder } from './PrismaQueryBuilder';

describe('PrismaQueryBuilder (Bun Test)', () => {
  it('should build empty query when no criteria provided', () => {
    const builder = new PrismaQueryBuilder();
    const result = builder.build();
    expect(result).toEqual({});
  });

  it('should apply pagination parameters', () => {
    const builder = new PrismaQueryBuilder();
    const result = builder.paginate(2, 15).build();

    expect(result.skip).toBe(15);
    expect(result.take).toBe(15);
  });

  it('should apply sort parameters', () => {
    const builder = new PrismaQueryBuilder();
    const result = builder.sort('projectName', 'asc').build();

    expect(result.orderBy).toEqual({ projectName: 'asc' });
  });

  it('should apply filter parameters and ignore undefined/empty values', () => {
    const builder = new PrismaQueryBuilder();
    const result = builder
      .filter({
        status: 'ON_GOING',
        department: 'CIVIL',
        emptyField: '',
        undefinedField: undefined,
      })
      .build();

    expect(result.where).toEqual({
      status: 'ON_GOING',
      department: 'CIVIL',
    });
  });

  it('should apply search parameters across multiple fields', () => {
    const builder = new PrismaQueryBuilder();
    const result = builder
      .search(['projectName', 'city'], 'Dhaka')
      .build();

    expect(result.where?.OR).toBeDefined();
    expect(result.where.OR).toHaveLength(2);
    expect(result.where.OR[0]).toEqual({
      projectName: { contains: 'Dhaka', mode: 'insensitive' },
    });
    expect(result.where.OR[1]).toEqual({
      city: { contains: 'Dhaka', mode: 'insensitive' },
    });
  });
});
