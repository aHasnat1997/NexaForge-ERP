import { z } from 'zod';

export const createRequestProductsSchema = z.object({
  // TODO: Add validation fields for requestProducts
}).passthrough();

export const updateRequestProductsSchema = createRequestProductsSchema.partial();
