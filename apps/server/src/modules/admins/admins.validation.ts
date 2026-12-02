import { z } from 'zod';

export const createAdminSchema = z.object({
  // TODO: Add validation fields for admins
}).passthrough();

export const updateAdminSchema = createAdminSchema.partial();
