import { z } from 'zod';

export const createCrewSchema = z.object({
  // TODO: Add validation fields for crews
}).passthrough();

export const updateCrewSchema = createCrewSchema.partial();
