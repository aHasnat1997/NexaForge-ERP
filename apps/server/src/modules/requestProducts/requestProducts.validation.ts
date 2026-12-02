import { z } from "zod";

const requestProductsSchema = z.object({
  productId: z.string(),
  projectId: z.string(),
  description: z.string(),
  startDate: z.string(),
  endDate: z.string()
});

const requestProductsStatusSchema = z.object({
  status: z.enum(['PENDING', 'APPROVED', 'REJECTED']),
  declineReason: z.string().optional()
})

export const RequestProductsValidation = {
  requestProductsSchema,
  requestProductsStatusSchema
};
