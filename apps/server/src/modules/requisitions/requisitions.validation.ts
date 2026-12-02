import { z } from 'zod';

export const createRequisitionSchema = z.object({
  // TODO: Add validation fields for requisitions
}).passthrough();

export const updateRequisitionSchema = createRequisitionSchema.partial();
