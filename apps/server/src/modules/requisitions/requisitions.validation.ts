import { z } from "zod";

const requisitionSchema = z.object({
  title: z.string(),
  projectId: z.string(),
  description: z.string(),
  amount: z.number(),
  documents: z.array(z.object({})).optional(),
});

const requisitionStatusSchema = z.object({
  status: z.enum(['PENDING', 'APPROVED', 'REJECTED']),
  declineReason: z.string().optional()
})

export const RequisitionsValidation = {
  requisitionSchema,
  requisitionStatusSchema
};
