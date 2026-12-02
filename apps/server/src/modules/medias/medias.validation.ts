import { z } from 'zod';

export const createMediaSchema = z.object({
  // TODO: Add validation fields for medias
}).passthrough();

export const updateMediaSchema = createMediaSchema.partial();
