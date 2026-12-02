import { z } from 'zod';

export const createProjectSchema = z.object({
  // TODO: Add validation fields for projects
}).passthrough();

export const updateProjectSchema = createProjectSchema.partial();
