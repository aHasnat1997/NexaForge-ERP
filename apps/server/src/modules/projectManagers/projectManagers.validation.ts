import { z } from 'zod';

export const createProjectManagerSchema = z.object({
  // TODO: Add validation fields for projectManagers
}).passthrough();

export const updateProjectManagerSchema = createProjectManagerSchema.partial();
