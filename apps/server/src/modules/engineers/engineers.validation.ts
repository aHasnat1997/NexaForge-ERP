import { z } from 'zod';

export const createEngineerSchema = z.object({
  // TODO: Add validation fields for engineers
}).passthrough();

export const updateEngineerSchema = createEngineerSchema.partial();
