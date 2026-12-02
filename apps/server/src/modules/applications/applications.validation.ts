import { z } from 'zod';

export const createApplicationSchema = z.object({
  // TODO: Add validation fields for applications
}).passthrough();

export const updateApplicationSchema = createApplicationSchema.partial();
