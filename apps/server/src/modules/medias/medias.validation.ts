import { z } from "zod";

const mediaSchema = z.object({
  title: z.string(),
  description: z.string(),
  image: z.object({}).optional(),
  keyword: z.string()
});

const mediaUpdateSchema = mediaSchema.partial();

const commentSchema = z.object({
  comment: z.string()
});

export const MediaValidation = {
  mediaSchema,
  mediaUpdateSchema,
  commentSchema
};
