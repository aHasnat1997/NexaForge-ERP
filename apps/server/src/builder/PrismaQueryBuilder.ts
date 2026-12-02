export class PrismaQueryBuilder {
  private query: Record<string, any> = {};

  search(fields: string[], searchTerm?: string): this {
    if (searchTerm) {
      this.query.where = {
        ...this.query.where,
        OR: fields.map((field) => ({
          [field]: { contains: searchTerm, mode: 'insensitive' },
        })),
      };
    }
    return this;
  }

  filter(filters: Record<string, unknown>): this {
    const allowedFilters = Object.entries(filters).reduce(
      (acc, [key, val]) => {
        if (val !== undefined && val !== '') {
          acc[key] = val;
        }
        return acc;
      },
      {} as Record<string, unknown>
    );

    this.query.where = { ...this.query.where, ...allowedFilters };
    return this;
  }

  paginate(page = 1, limit = 10): this {
    this.query.skip = (page - 1) * limit;
    this.query.take = limit;
    return this;
  }

  sort(sortBy = 'createdAt', sortOrder: 'asc' | 'desc' = 'desc'): this {
    this.query.orderBy = { [sortBy]: sortOrder };
    return this;
  }

  build(): Record<string, any> {
    return this.query;
  }
}
