import { z } from 'zod';

export const createProductSchema = z.object({
  // TODO: Add validation fields for products
}).passthrough();

export const updateProductSchema = createProductSchema.partial();
