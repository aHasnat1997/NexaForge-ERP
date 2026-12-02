import { z } from 'zod';

export const createClientSchema = z.object({
  // TODO: Add validation fields for clients
}).passthrough();

export const updateClientSchema = createClientSchema.partial();
