import { z } from "zod";

const crewSchema = z.object({
  fullName: z.string(),
  phone: z.string(),
  nid: z.string(),
  productId: z.string().optional(),
  profileImage: z.object({}).optional()
});

const updateSchema = z.object({
  fullName: z.string().optional(),
  phone: z.string().optional(),
  nid: z.string().optional(),
  productId: z.string().optional(),
  profileImage: z.object({}).optional()
});

const assignSchema = z.object({
  productId: z.string(),
  crewIds: z.array(z.string())
});

export const CrewValidation = {
  crewSchema,
  updateSchema,
  assignSchema
};
